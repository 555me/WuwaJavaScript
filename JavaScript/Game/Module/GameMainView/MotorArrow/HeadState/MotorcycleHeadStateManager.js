"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MotorcycleHeadStateManager = void 0;
const UE = require("ue"),
    Time_1 = require("../../../../../Core/Common/Time"),
    CommonParamById_1 = require("../../../../../Core/Define/ConfigCommon/CommonParamById"),
    ResourceSystem_1 = require("../../../../../Core/Resource/ResourceSystem"),
    UiLayer_1 = require("../../../../Ui/UiLayer"),
    MotorcycleBuffGateHeadState_1 = require("./MotorcycleBuffGateHeadState"),
    MotorcycleBuffItem_1 = require("./MotorcycleBuffItem"),
    MotorcycleDropBuffGateHeadState_1 = require("./MotorcycleDropBuffGateHeadState"),
    NEXT_BUFF_DURATION = 500;
class MotorcycleHeadStateManager {
    constructor() {
        this.rlt = new Map, this.U$g = void 0, this.$aC = 0, this.MotorcycleBattleBuff = void 0, this.MotorcycleBattleBuffUp = void 0, this.WaitToShowBattleBuff = []
    }
    Init() {
        var t = CommonParamById_1.configCommonParamById.GetStringConfig("MotorArrowDropHeadScaleCurvePath");
        this.U$g = ResourceSystem_1.ResourceSystem.Load(t, UE.CurveFloat)
    }
    UpdateHeadState(e, i, r) {
        if (0 === i.ActionType || 1 === i.ActionType) {
            let t = this.rlt.get(i.EntityId);
            t || ((t = new e) instanceof MotorcycleBuffGateHeadState_1.MotorcycleBuffGateHeadState ? t.CreateHeadStateView(UiLayer_1.UiLayer.WorldSpaceUiRootItem, r) : t instanceof MotorcycleDropBuffGateHeadState_1.MotorcycleDropBuffGateHeadState ? t.CreateHeadStateView(UiLayer_1.UiLayer.WorldSpaceUiRootItem, r, this.U$g) : t.CreateHeadStateView(UiLayer_1.UiLayer.WorldSpaceUiRootItem, i), this.rlt.set(i.EntityId, t)), t.UpdateByHeadInfo(i)
        } else 2 === i.ActionType && (e = this.rlt.get(i.EntityId)) && (e.DestroyAsync(), this.rlt.delete(i.EntityId))
    }
    K7g() {
        var t = this.MotorcycleBattleBuff;
        this.MotorcycleBattleBuff = this.MotorcycleBattleBuffUp, this.MotorcycleBattleBuffUp = t
    }
    X7g(t) {
        return !(Time_1.Time.WorldTime < this.$aC || (this.MotorcycleBattleBuff?.IsFree ? (this.MotorcycleBattleBuff.UpdateBuffInfo(t), this.MotorcycleBattleBuff.SetActive(!0), this.$aC = Time_1.Time.WorldTime + NEXT_BUFF_DURATION, 0) : !this.MotorcycleBattleBuffUp?.IsFree || (this.MotorcycleBattleBuffUp.UpdateBuffInfo(t), this.MotorcycleBattleBuffUp.SetActive(!0), this.MotorcycleBattleBuff.SetUp(), this.K7g(), this.$aC = Time_1.Time.WorldTime + NEXT_BUFF_DURATION, 0)))
    }
    CreateMotorcycleBuffItem(t) {
        this.MotorcycleBattleBuff || (this.MotorcycleBattleBuff = new MotorcycleBuffItem_1.MotorcycleBattleBuff, this.MotorcycleBattleBuff.CreateHeadStateView(UiLayer_1.UiLayer.WorldSpaceUiRootItem, t), this.MotorcycleBattleBuffUp = new MotorcycleBuffItem_1.MotorcycleBattleBuff, this.MotorcycleBattleBuffUp.CreateHeadStateView(UiLayer_1.UiLayer.WorldSpaceUiRootItem, t)), this.X7g(t) || this.WaitToShowBattleBuff.push(t)
    }
    Tick() {
        this.MotorcycleBattleBuff && (0 < this.WaitToShowBattleBuff.length && this.X7g(this.WaitToShowBattleBuff[0]) && this.WaitToShowBattleBuff.shift(), this.MotorcycleBattleBuff.Tick(), this.MotorcycleBattleBuffUp.Tick())
    }
    Clear() {
        for (const t of this.rlt.values()) t.DestroyAsync();
        this.rlt.clear(), this.MotorcycleBattleBuff?.DestroyAsync(), this.MotorcycleBattleBuff = void 0, this.MotorcycleBattleBuffUp?.DestroyAsync(), this.MotorcycleBattleBuffUp = void 0, this.WaitToShowBattleBuff.length = 0, this.U$g = void 0
    }
}
exports.MotorcycleHeadStateManager = MotorcycleHeadStateManager;
//# sourceMappingURL=MotorcycleHeadStateManager.js.map