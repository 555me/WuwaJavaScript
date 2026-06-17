"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.TowerDefenseHeadStateManager = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../Core/Common/Log"),
    CommonParamById_1 = require("../../../../Core/Define/ConfigCommon/CommonParamById"),
    ResourceSystem_1 = require("../../../../Core/Resource/ResourceSystem"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    UiLayer_1 = require("../../../Ui/UiLayer"),
    TowerDefenseHeadStateData_1 = require("./TowerDefenseHeadStateData"),
    TowerDefenseHeadStateDynamicBatchView_1 = require("./TowerDefenseHeadStateDynamicBatchView");
class TowerDefenseHeadStateManager {
    constructor() {
        this.rlt = new Map, this.ZQu = [], this.eKu = [], this.tKu = [], this.tue = [], this.iKu = void 0, this
            .Hri = 0, this.Lin = 0, this.oYu = void 0
    }
    Init() {
        this.Hri = CommonParamById_1.configCommonParamById.GetIntConfig("TowerDefenseHeadStateShowMaxDistance"),
            this.Lin = CommonParamById_1.configCommonParamById.GetIntConfig("TowerDefenseHeadStateShowMinDistance")
    }
    OnWorldDone() {
        this.LoadDynamicBatchView()
    }
    LoadDynamicBatchView() {
        this.oYu = new TowerDefenseHeadStateDynamicBatchView_1.TowerDefenseHeadStateDynamicBatchView, this.oYu
            .CreateThenShowByResourceIdAsync("UiItem_TowerDefenseHPDynamicBatch", UiLayer_1.UiLayer
                .WorldSpaceUiRootItem, !0)
    }
    AddEntity(e, t, i, s, o) {
        var r;
        this.rlt.has(e) || ((r = new TowerDefenseHeadStateData_1.TowerDefenseHeadStateData)
            .EntityId = e, r.UpdatePosition(t), r.UpdateHp(s, i, o), this.rlt.set(e, r), this.ZQu.push(r), this
            .eKu.push(r), Log_1.Log.CheckDebug() && Log_1.Log.Debug("TowerDefenseBattle", 17, "塔防怪物添加血条", [
                "entityId", e
            ]))
    }
    HandleMsg(e, t, i, s, o) {
        var r = this.rlt.get(e);
        r ? (r.UpdatePosition(t), r.UpdateHp(s, i, o) && this.eKu.push(r)) : this.AddEntity(e, t, i, s, o)
    }
    RemoveEntity(e) {
        var t = this.rlt.get(e);
        t && (this.rlt.delete(e), this.tKu.push(t), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("TowerDefenseBattle",
            17, "塔防怪物移除血条", ["entityId", e])
    }
    Tick(e) {
        for (const i of this.ZQu) i.ScaleCurve = this.GetScaleCurve();
        this.ZQu.length = 0;
        for (const s of this.eKu) s.RefreshHpAndShield();
        this.eKu.length = 0, this.tue.length = 0;
        var t = ControllerHolder_1.ControllerHolder.CameraController.MainModel.CameraLocation;
        for (const o of this.rlt.values()) o.RefreshDistance(t), o.DistanceSquared < this.Hri && o.DistanceSquared >
            this.Lin ? (o.SetVisible(!0), o.Tick(e), this.tue.push(o)) : o.SetVisible(!1);
        for (const r of this.tKu) r.Destroy();
        if (this.tKu.length = 0, this.oYu?.GetIsEnable() && (this.oYu.ClearDynamicBatchMesh(), 0 < this.tue
            .length)) {
            this.tue.sort((e, t) => t.DistanceSquared - e.DistanceSquared);
            for (let e = Math.max(this.tue.length - 15, 0); e < this.tue.length; e++) this.oYu
                .AddToDynamicBatchMesh(this.tue[e]);
            this.tue.length = 0
        }
    }
    GetScaleCurve() {
        var e;
        return this.iKu || (e = CommonParamById_1.configCommonParamById.GetStringConfig("HeadStateScaleCurvePath"),
            this.iKu = ResourceSystem_1.ResourceSystem.Load(e, UE.CurveFloat, "Ui.TrapDefenseUi")), this.iKu
    }
    Clear() {
        this.ZQu.length = 0, this.eKu.length = 0;
        for (const e of this.rlt.values()) e.Destroy();
        this.rlt.clear();
        for (const t of this.tKu) t.Destroy();
        this.tKu.length = 0, this.iKu = void 0, this.oYu?.Destroy(), this.oYu = void 0
    }
}
exports.TowerDefenseHeadStateManager = TowerDefenseHeadStateManager;
//# sourceMappingURL=TowerDefenseHeadStateManager.js.map
