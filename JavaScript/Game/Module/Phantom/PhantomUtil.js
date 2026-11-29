"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PhantomUtil = void 0;
const Log_1 = require("../../../Core/Common/Log");
Protocol_1 = require("../../../Core/Define/Net/Protocol");
DataTableUtil_1 = require("../../../Core/Utils/DataTableUtil");
EventDefine_1 = require("../../Common/Event/EventDefine");
EventSystem_1 = require("../../Common/Event/EventSystem");
ConfigManager_1 = require("../../Manager/ConfigManager");
ControllerHolder_1 = require("../../Manager/ControllerHolder");
ModelManager_1 = require("../../Manager/ModelManager");
UiManager_1 = require("../../Ui/UiManager");
SummonedEntityUtil_1 = require("./SummonedEntityUtil");
SmartObjectComponent_1 = require("../../NewWorld/SceneItem/Common/Component/SmartObjectComponent");
BlackboardController_1 = require("../../World/Controller/BlackboardController");
PHANTOMSKILLIDSTART = 2e5;
VISION_MORPH_SKILL_ID = 200001;
VISION_MORPH_MULTI_SKILL_ID = 200003;
class PhantomUtil
{
    static GetEntityVisionSkillId(e, t)
    {
        t = this.GetSkillGroupId(t);
        if (t === VISION_MORPH_SKILL_ID)
        {
            e = this.GetSummonedEntityByOwnerId(e, Protocol_1.Aki.Protocol.Summon.x3s.Proto_ESummonTypeConcomitantVision);
            if (e?.Valid)
            {
                e = e.Entity.GetComponent(48);
                if (e?.IsInMultiSkill()) return e?.CanSummonerStartNextMultiSkill() ? (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 17, "幻象可以使用下一段技能,SkillId返回200003"), VISION_MORPH_MULTI_SKILL_ID) : (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 17, "幻象还不能使用下一段技能,但是已经进入多段技能状态,SkillId返回0"), 0)
            }
        }
        return t
    }
    static GetSkillGroupId(e)
    {
        return this.NaS(e)
    }
    static NaS(e; t = 0)
    {
        return e >= PHANTOMSKILLIDSTART ? ConfigManager_1.ConfigManager.PhantomBattleConfig.GetPhantomSkillBySkillId(e).SkillGroupId : (e = ConfigManager_1.ConfigManager.RouletteConfig.GetExploreConfigById(e)) ? e.SkillGroupId : 0
    }
    static GetSkillCd(e)
    {
        return this.VaS(e)
    }
    static VaS(e; t = 0)
    {
        return !(e < PHANTOMSKILLIDSTART) && (e = ConfigManager_1.ConfigManager.PhantomBattleConfig.GetPhantomSkillBySkillId(e)) ? e.SkillCD : -1
    }
    static GetSkillBuffIds(e)
    {
        return !(e < PHANTOMSKILLIDSTART) && (e = ConfigManager_1.ConfigManager.PhantomBattleConfig.GetPhantomSkillBySkillId(e)) ? e.BuffIds : []
    }
    static GetSkillSettleIds(e)
    {
        return this.HaS(e)
    }
    static HaS(e; t = 0)
    {
        return !(e < PHANTOMSKILLIDSTART) && (e = ConfigManager_1.ConfigManager.PhantomBattleConfig.GetPhantomSkillBySkillId(e)) ? e.SettleIds : []
    }
    static GetVisionData(e)
    {
        return DataTableUtil_1.DataTableUtil.GetDataTableRowFromName(18, e.toString())
    }
    static GetSummonedEntity(e, t; r = 1)
    {
        return (0, SummonedEntityUtil_1.getSummonedEntity)(e, t, r)
    }
    static GetSummonedEntityByOwnerId(e, t; r = 1)
    {
        return (0, SummonedEntityUtil_1.getSummonedEntityByOwnerId)(e, t, r)
    }
    static SetVisionEnable(e, t, r; n = !0)
    {
        var o = e.GetComponent(0);
        e = e.GetComponent(49);
        o && e && (e = e.GetCurrentPosition(); o = o.VisionServerEntityIds[e]) && (e = ModelManager_1.ModelManager.CreatureModel?.GetEntity(o)) && (ControllerHolder_1.ControllerHolder.CreatureController.SetEntityEnable(e.Entity, t, r, n), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnPhantomEnableStateChange, t))
    }
    static OpenVisionEquipmentView(e; t = -1, r)
    {
        e = {
            RoleId: e,
            SelectIndex: t,
            Source: r
        };
        UiManager_1.UiManager.OpenView("VisionEquipmentView", e)
    }
    static CloseAndOpenVisionEquipmentView(e, t; r = -1)
    {
        t = {
            RoleId: t,
            SelectIndex: r
        };
        UiManager_1.UiManager.CloseAndOpenView(e, "VisionEquipmentView", t)
    }
    static IsInVisionSkill()
    {
        var e = ModelManager_1.ModelManager.SceneTeamModel?.GetCurrentEntity?.Entity?.GetComponent(229);
        return !!e && (e.HasTag(-2100129479) || e.HasTag(-1369542279))
    }
    static BeforeVisionSkillExecute(e, t)
    {
        var r = ModelManager_1.ModelManager.PhantomInteractModel;
        n = r.GetClosetVisionDisplayTargetPoint();
        o = {};
        n = (n ? (o.ExtraTargetLocation = n.ToUeVector(), BlackboardController_1.BlackboardController.SetVectorValueByEntity(e.Id, SmartObjectComponent_1.MOVE_TARGET_KEY, n.X, n.Y, n.Z)) : BlackboardController_1.BlackboardController.RemoveValueByEntity(e.Id, SmartObjectComponent_1.MOVE_TARGET_KEY); r.GetVisionDisplayHighlightExploreTypes());
        return 0 < n.length && n.includes("MammothSlide") ? (BlackboardController_1.BlackboardController.SetBooleanValueByEntity(e.Id, SmartObjectComponent_1.MAMMOTH_SLIDE_TYPE_KEY, !0); r = 6000195 === t, BlackboardController_1.BlackboardController.SetBooleanValueByEntity(e.Id, SmartObjectComponent_1.MAMMOTH_SLIDE_MONSTER_KEY, r)) : (BlackboardController_1.BlackboardController.RemoveValueByEntity(e.Id, SmartObjectComponent_1.MAMMOTH_SLIDE_TYPE_KEY), BlackboardController_1.BlackboardController.RemoveValueByEntity(e.Id, SmartObjectComponent_1.MAMMOTH_SLIDE_MONSTER_KEY)), o
    }
}
exports.PhantomUtil = PhantomUtil;
//# sourceMappingURL=PhantomUtil.js.map
