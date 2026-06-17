"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PhantomUtil = void 0;
const Log_1 = require("../../../Core/Common/Log"),
    Protocol_1 = require("../../../Core/Define/Net/Protocol"),
    DataTableUtil_1 = require("../../../Core/Utils/DataTableUtil"),
    MathUtils_1 = require("../../../Core/Utils/MathUtils"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    UiManager_1 = require("../../Ui/UiManager"),
    CombatLog_1 = require("../../Utils/CombatLog");
var ESummonType = Protocol_1.Aki.Protocol.Summon.x3s;
const SmartObjectComponent_1 = require("../../NewWorld/SceneItem/Common/Component/SmartObjectComponent"),
    BlackboardController_1 = require("../../World/Controller/BlackboardController"),
    PHANTOMSKILLIDSTART = 2e5,
    VISION_MORPH_SKILL_ID = 200001,
    VISION_MORPH_MULTI_SKILL_ID = 200003;
class PhantomUtil {
    static GetEntityVisionSkillId(e, t) {
        t = this.GetSkillGroupId(t);
        if (t === VISION_MORPH_SKILL_ID) {
            e = this.GetSummonedEntityByOwnerId(e, Protocol_1.Aki.Protocol.Summon.x3s
                .Proto_ESummonTypeConcomitantVision);
            if (e?.Valid) {
                e = e.Entity.GetComponent(47);
                if (e?.IsInMultiSkill()) return e?.CanSummonerStartNextMultiSkill() ? (Log_1.Log.CheckDebug() &&
                    Log_1.Log.Debug("Battle", 17, "幻象可以使用下一段技能,SkillId返回200003"),
                    VISION_MORPH_MULTI_SKILL_ID) : (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 17,
                    "幻象还不能使用下一段技能,但是已经进入多段技能状态,SkillId返回0"), 0)
            }
        }
        return t
    }
    static GetSkillGroupId(e) {
        return e >= PHANTOMSKILLIDSTART ? ConfigManager_1.ConfigManager.PhantomBattleConfig
            .GetPhantomSkillBySkillId(e)
            .SkillGroupId : (e = ConfigManager_1.ConfigManager.RouletteConfig.GetExploreConfigById(e)) ? e
            .SkillGroupId : 0
    }
    static GetSkillCd(e) {
        return !(e < PHANTOMSKILLIDSTART) && (e = ConfigManager_1.ConfigManager.PhantomBattleConfig
            .GetPhantomSkillBySkillId(e)) ? e.SkillCD : -1
    }
    static GetSkillBuffIds(e) {
        return !(e < PHANTOMSKILLIDSTART) && (e = ConfigManager_1.ConfigManager.PhantomBattleConfig
            .GetPhantomSkillBySkillId(e)) ? e.BuffIds : []
    }
    static GetSkillSettleIds(e) {
        return !(e < PHANTOMSKILLIDSTART) && (e = ConfigManager_1.ConfigManager.PhantomBattleConfig
            .GetPhantomSkillBySkillId(e)) ? e.SettleIds : []
    }
    static GetVisionData(e) {
        return DataTableUtil_1.DataTableUtil.GetDataTableRowFromName(18, e.toString())
    }
    static GetSummonedEntity(e, t, r = 1) {
        var o = e.GetComponent(0);
        let n = 0;
        switch (t) {
            case ESummonType.Proto_ESummonTypeConcomitantCustom:
                var a = o.CustomServerEntityIds;
                if (0 === a.length) return;
                if (r < 1 || r > a.length) return void CombatLog_1.CombatLog.Error("Skill", e, "获取伴生物实体失败，位置参数错误", [
                    "position", r
                ], ["serverEntityIds", a]);
                n = a[r - 1];
                break;
            case ESummonType.Proto_ESummonTypeConcomitantVision:
                a = e.GetComponent(48)
                    ?.GetCurrentPosition() ?? 0;
                n = o.VisionServerEntityIds[a];
                break;
            case ESummonType.Proto_ESummonTypeConcomitantPhantomRole:
                n = o.VisionControlCreatureDataId ?? 0;
                break;
            case ESummonType.Proto_ESummonTypeConcomitantWeakVision:
                n = o.BossRushCreatureDataId;
                break;
            case ESummonType.Proto_ESummonTypeConcomitantMotorcycle:
                n = MathUtils_1.MathUtils.LongToNumber(o.FollowerInfo?.F4n ?? 0)
        }
        return ModelManager_1.ModelManager.CreatureModel.GetEntity(n)
    }
    static GetSummonedEntityByOwnerId(e, t, r = 1) {
        e = ModelManager_1.ModelManager.CharacterModel?.GetHandle(e);
        if (e?.Valid) {
            e = PhantomUtil.GetSummonedEntity(e.Entity, t, r);
            if (e?.Valid) return e
        }
    }
    static SetVisionEnable(e, t, r, o = !0) {
        var n = e.GetComponent(0),
            e = e.GetComponent(48);
        n && e && (e = e.GetCurrentPosition(), n = n.VisionServerEntityIds[e]) && (e = ModelManager_1.ModelManager
            .CreatureModel?.GetEntity(n)) && (ControllerHolder_1.ControllerHolder.CreatureController
            .SetEntityEnable(e.Entity, t, r, o), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                .OnPhantomEnableStateChange, t))
    }
    static OpenVisionEquipmentView(e, t = -1, r) {
        e = {
            RoleId: e,
            SelectIndex: t,
            Source: r
        };
        UiManager_1.UiManager.OpenView("VisionEquipmentView", e)
    }
    static CloseAndOpenVisionEquipmentView(e, t, r = -1) {
        t = {
            RoleId: t,
            SelectIndex: r
        };
        UiManager_1.UiManager.CloseAndOpenView(e, "VisionEquipmentView", t)
    }
    static IsInVisionSkill() {
        var e = ModelManager_1.ModelManager.SceneTeamModel?.GetCurrentEntity?.Entity?.GetComponent(221);
        return !!e && (e.HasTag(-2100129479) || e.HasTag(-1369542279))
    }
    static BeforeVisionSkillExecute(e, t) {
        var r = ModelManager_1.ModelManager.PhantomInteractModel,
            o = r.GetClosetVisionDisplayTargetPoint(),
            n = {},
            o = (o ? (n.ExtraTargetLocation = o.ToUeVector(), BlackboardController_1.BlackboardController
                    .SetVectorValueByEntity(e.Id, SmartObjectComponent_1.MOVE_TARGET_KEY, o.X, o.Y, o.Z)) :
                BlackboardController_1.BlackboardController.RemoveValueByEntity(e.Id, SmartObjectComponent_1
                    .MOVE_TARGET_KEY), r.GetVisionDisplayHighlightExploreTypes());
        return 0 < o.length && o.includes("MammothSlide") ? (BlackboardController_1.BlackboardController
                .SetBooleanValueByEntity(e.Id, SmartObjectComponent_1.MAMMOTH_SLIDE_TYPE_KEY, !0), r = 6000195 ===
                t, BlackboardController_1.BlackboardController.SetBooleanValueByEntity(e.Id, SmartObjectComponent_1
                    .MAMMOTH_SLIDE_MONSTER_KEY, r)) : (BlackboardController_1.BlackboardController
                .RemoveValueByEntity(e.Id, SmartObjectComponent_1.MAMMOTH_SLIDE_TYPE_KEY), BlackboardController_1
                .BlackboardController.RemoveValueByEntity(e.Id, SmartObjectComponent_1.MAMMOTH_SLIDE_MONSTER_KEY)),
            n
    }
}
exports.PhantomUtil = PhantomUtil;
//# sourceMappingURL=PhantomUtil.js.map
