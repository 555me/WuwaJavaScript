"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.HighlightExploreSkillLogic = void 0;
const Log_1 = require("../../../../../../Core/Common/Log"),
    TimerSystem_1 = require("../../../../../../Core/Timer/TimerSystem"),
    GameplayTagUtils_1 = require("../../../../../../Core/Utils/GameplayTagUtils"),
    EventDefine_1 = require("../../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../../Common/Event/EventSystem"),
    TimeUtil_1 = require("../../../../../Common/TimeUtil"),
    ControllerHolder_1 = require("../../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    PhantomUtil_1 = require("../../../../../Module/Phantom/PhantomUtil"),
    RouletteController_1 = require("../../../../../Module/Roulette/RouletteController"),
    DEFAULT_HIGHLIGHT_TAG = "角色.Common.技能通用标识.探索技能高亮";
class HighlightExploreSkillLogic {
    constructor() {
        this.Nlg = -2028614394, this.Kng = 1001, this.ETt = -1, this.Wlg = !1, this.Xng = !1, this.r1t = 0, this
            .TDe = void 0, this.Xte = void 0, this.utg = void 0, this.Cnv = 0, this.tGo = () => {
                this.r1t < 0 || (this.r1t > TimerSystem_1.MAX_TIME ? this.TDe = TimerSystem_1.TimerSystem.Delay(this
                        .tGo, TimerSystem_1.MAX_TIME) : this.r1t < TimerSystem_1.MIN_TIME ? this.Mzo() : this
                    .TDe = TimerSystem_1.TimerSystem.Delay(this.Mzo, this.r1t))
            }, this.Mzo = () => {
                Log_1.Log.CheckInfo() && Log_1.Log.Info("LevelEvent", 79, "高亮时间结束，玩家探索技能取消高亮", ["Id", this.Kng]),
                    this.Ezo(this.Wlg)
            }, this.Szo = () => {
                ModelManager_1.ModelManager.RouletteModel.CurrentExploreSkillId === this.Kng ? 3001 === this.Kng ?
                    ModelManager_1.ModelManager.RouletteModel.CurrentEquipItemId === this.ETt ? this.NDc() : this
                    .VDc() : (Log_1.Log.CheckInfo() && Log_1.Log.Info("LevelEvent", 79, "切换探索技能，玩家探索技能高亮", ["Id",
                        this.Kng
                    ]), this.NDc()) : (Log_1.Log.CheckInfo() && Log_1.Log.Info("LevelEvent", 79,
                        "切换探索技能，玩家探索技能取消高亮", ["Id", this.Kng]), this.VDc())
            }, this.yzo = (t, e, i) => {
                let s = this.Kng - 1001 + 210001;
                e === (s = e !== s && (e = PhantomUtil_1.PhantomUtil.GetVisionData(this.Kng)) ? e.技能ID : s) && (
                    Log_1.Log.CheckInfo() && Log_1.Log.Info("LevelEvent", 79, "使用高亮技能，玩家探索技能取消高亮", ["Id", this
                        .Kng
                    ]), this.Ezo(this.Wlg))
            }
    }
    Init(t) {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("Character", 79, t.LogKey + "高亮模块初始化", ["EntityId", t.Entity.Id]),
            this.utg = t, this.Xte?.HasTag(this.Nlg) && (this.Xte.RemoveTag(this.Nlg), t.TagComponent?.AddTag(this
                .Nlg)), this.Xte = t.TagComponent
    }
    Dispose() {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("Character", 79, this.utg?.LogKey + "高亮模块清理", ["EntityId", this.utg
            ?.Entity.Id
        ]), this.Xng && this.Ezo(!0), this.TDe && (TimerSystem_1.TimerSystem.Remove(this.TDe), this.TDe =
            void 0), this.utg = void 0, this.Xte = void 0
    }
    GetHighlightSkillId() {
        var t;
        return this.Xng && (t = PhantomUtil_1.PhantomUtil.GetVisionData(this.Kng)) && 2 === t.类型 ? t.技能ID : 0
    }
    GetHighlightExploreToolId() {
        return this.Xng ? this.Kng : 0
    }
    ShowHighlightExploreSkill(t, e, i, s, h, o, l) {
        var r;
        this.Xng ? Log_1.Log.CheckInfo() && Log_1.Log.Info("LevelEvent", 79, "上一次高亮探索技能未结束", ["当前ExploreToolId",
                this.Kng
            ], ["高亮ExploreToolId", t]) : 1013 === t && ModelManager_1.ModelManager.GameModeModel.IsMulti || 3001 ===
            t && !h || 3001 !== t && h || ((r = GameplayTagUtils_1.GameplayTagUtils.GetTagIdByName(s ??
                    DEFAULT_HIGHLIGHT_TAG)) ? ModelManager_1.ModelManager.RouletteModel
                .GetCurrentExploreRouletteListData()
                .IsExploreSkillIdAllowEquip(t) ? this.utg.CheckAllowLevelEventHighlightSkill() ? (this.Nlg = r, this
                    .Kng = t, this.ETt = h ?? -1, this.Wlg = i ?? !1, this.r1t = 0 < e ? e * TimeUtil_1.TimeUtil
                    .InverseMillisecond : -1, this.Cnv = 3001 === t ? ModelManager_1.ModelManager.RouletteModel
                    .CurrentEquipItemId : 0, Log_1.Log.CheckInfo() && Log_1.Log.Info("LevelEvent", 79,
                        "主动触发玩家探索技能高亮", ["Id", t]), this.Izo(o ?? !1, l ?? !0)) : Log_1.Log.CheckInfo() && Log_1.Log
                .Info("LevelEvent", 79, "尝试高亮技能失败, CheckAllowLevelEventHighlightSkill判定不通过", ["Id", t]) : Log_1.Log
                .CheckInfo() && Log_1.Log.Info("LevelEvent", 79, "尝试高亮的探索技能禁止在当前轮盘类型装配", ["Id", t]) : Log_1.Log
                .CheckError() && Log_1.Log.Error("LevelEvent", 79, "高亮探索技能对应Tag未注册,请检查", ["tagName", s]))
    }
    HideHighlightExploreSkill() {
        this.Xng && (Log_1.Log.CheckInfo() && Log_1.Log.Info("LevelEvent", 79, "主动触发玩家探索技能取消高亮", ["Id", this.Kng]),
            this.Ezo(this.Wlg))
    }
    NDc() {
        this.Xte && !this.Xte.HasTag(this.Nlg) && this.Xte.AddTag(this.Nlg)
    }
    VDc() {
        this.Xte && this.Xte.HasTag(this.Nlg) && this.Xte.RemoveTag(this.Nlg)
    }
    Izo(t, e) {
        this.Xng = !0, this.utg.OnLevelEventHighlightSkillUpdate(!0);
        var i = this.Wlg ? 2 : 0;
        3001 === this.Kng ? (ControllerHolder_1.ControllerHolder.SpecialItemController.EquipSpecialItem(this.ETt, !
                0, t, i), ModelManager_1.ModelManager.ExploreModel.SetExploreSkillId(this.Kng, i, "触发技能高亮")) :
            ModelManager_1.ModelManager.ExploreModel.CheckNeedChangeSkill(this.Kng, 2) && (RouletteController_1
                .RouletteController.ExploreSkillSetRequest(this.Kng), ModelManager_1.ModelManager.ExploreModel
                .SetExploreSkillId(this.Kng, i, "触发技能高亮")), Log_1.Log.CheckInfo() && Log_1.Log.Info("LevelEvent",
                79, "开始监听高亮事件", ["Id", this.Kng]), e && EventSystem_1.EventSystem.Add(EventDefine_1.EEventName
                .CharUseSkill, this.yzo), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName
                .OnChangeSelectedExploreId, this.Szo), this.NDc(), this.tGo()
    }
    Ezo(e) {
        if (this.Xng = !1, this.utg.OnLevelEventHighlightSkillUpdate(!1), this.VDc(), e) {
            let t = !0;
            1013 === this.Kng && (e = ModelManager_1.ModelManager.CreatureModel.GetPlayerId(), e =
                    ControllerHolder_1.ControllerHolder.FormationDataController.GetPlayerEntity(e)
                    ?.GetComponent(241)) && e.IsFollowerEnable() && (t = !1), ModelManager_1.ModelManager
                .ExploreModel.ResetExplodeSkillId(2, "OnHideHighlightExploreSkill"), t ? (e = ModelManager_1
                    .ModelManager.ExploreModel.GetTopLayerExplodeSkillId(), RouletteController_1.RouletteController
                    .ExploreSkillSetRequest(e)) : ModelManager_1.ModelManager.ExploreModel.SetExploreSkillId(this
                    .Kng, 0, "取消技能高亮")
        }
        3001 === this.Kng && 0 !== this.Cnv && (RouletteController_1.RouletteController.TrySetExtraItemIdForReplace(
                this.Cnv), RouletteController_1.RouletteController.RefreshExploreSkillButton(), this.Cnv = 0), Log_1
            .Log.CheckInfo() && Log_1.Log.Info("LevelEvent", 79, "停止监听高亮事件", ["Id", this.Kng]), EventSystem_1
            .EventSystem.Has(EventDefine_1.EEventName.CharUseSkill, this.yzo) && EventSystem_1.EventSystem.Remove(
                EventDefine_1.EEventName.CharUseSkill, this.yzo), EventSystem_1.EventSystem.Remove(EventDefine_1
                .EEventName.OnChangeSelectedExploreId, this.Szo), this.TDe && TimerSystem_1.TimerSystem.Has(this
                .TDe) && (TimerSystem_1.TimerSystem.Remove(this.TDe), this.TDe = void 0), this.r1t = 0
    }
}
exports.HighlightExploreSkillLogic = HighlightExploreSkillLogic;
//# sourceMappingURL=HighlightExploreSkillLogic.js.map
