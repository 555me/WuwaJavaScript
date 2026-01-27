"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MotorcycleHeadStateManager = void 0;
const UE = require("ue"),
    CommonParamById_1 = require("../../../../../Core/Define/ConfigCommon/CommonParamById"),
    ResourceSystem_1 = require("../../../../../Core/Resource/ResourceSystem"),
    UiLayer_1 = require("../../../../Ui/UiLayer"),
    MotorcycleBuffGateHeadState_1 = require("./MotorcycleBuffGateHeadState"),
    MotorcycleBuffItem_1 = require("./MotorcycleBuffItem"),
    MotorcycleDropBuffGateHeadState_1 = require("./MotorcycleDropBuffGateHeadState");
class MotorcycleHeadStateManager {
    constructor() {
        this.rlt = new Map, this.h4g = void 0, this.MotorcycleBattleBuff = void 0, this.WaitToShowBattleBuff = []
    }
    Init() {
        var e = CommonParamById_1.configCommonParamById.GetStringConfig("MotorArrowDropHeadScaleCurvePath");
        this.h4g = ResourceSystem_1.ResourceSystem.Load(e, UE.CurveFloat)
    }
    UpdateHeadState(t, o, r) {
        if (0 === o.ActionType || 1 === o.ActionType) {
            let e = this.rlt.get(o.EntityId);
            e || ((e = new t) instanceof MotorcycleBuffGateHeadState_1.MotorcycleBuffGateHeadState ? e.CreateHeadStateView(UiLayer_1.UiLayer.WorldSpaceUiRootItem, r) : e instanceof MotorcycleDropBuffGateHeadState_1.MotorcycleDropBuffGateHeadState ? e.CreateHeadStateView(UiLayer_1.UiLayer.WorldSpaceUiRootItem, r, this.h4g) : e.CreateHeadStateView(UiLayer_1.UiLayer.WorldSpaceUiRootItem, o), this.rlt.set(o.EntityId, e)), e.UpdateByHeadInfo(o)
        } else 2 === o.ActionType && (t = this.rlt.get(o.EntityId)) && (t.DestroyAsync(), this.rlt.delete(o.EntityId))
    }
    CreateMotorcycleBuffItem(e) {
        this.MotorcycleBattleBuff || (this.MotorcycleBattleBuff = new MotorcycleBuffItem_1.MotorcycleBattleBuff, this.MotorcycleBattleBuff.CreateHeadStateView(UiLayer_1.UiLayer.WorldSpaceUiRootItem, e)), this.MotorcycleBattleBuff.IsFree ? (this.MotorcycleBattleBuff.UpdateBuffInfo(e), this.MotorcycleBattleBuff.SetActive(!0)) : this.WaitToShowBattleBuff.push(e)
    }
    Tick() {
        var e;
        this.MotorcycleBattleBuff && (this.MotorcycleBattleBuff.IsFree && 0 < this.WaitToShowBattleBuff.length && (e = this.WaitToShowBattleBuff.shift(), this.MotorcycleBattleBuff.UpdateBuffInfo(e), this.MotorcycleBattleBuff.SetActive(!0)), this.MotorcycleBattleBuff.Tick())
    }
    Clear() {
        for (const e of this.rlt.values()) e.DestroyAsync();
        this.rlt.clear(), this.MotorcycleBattleBuff?.DestroyAsync(), this.WaitToShowBattleBuff.length = 0, this.MotorcycleBattleBuff = void 0, this.h4g = void 0
    }
}
exports.MotorcycleHeadStateManager = MotorcycleHeadStateManager;
//# sourceMappingURL=MotorcycleHeadStateManager.js.map