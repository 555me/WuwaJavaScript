"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.GrapplingHookPoint = void 0;
const puerts_1 = require("puerts"),
    UE = require("ue"),
    Info_1 = require("../../../../../Core/Common/Info"),
    Log_1 = require("../../../../../Core/Common/Log"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    Global_1 = require("../../../../Global"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    InputMappingsDefine_1 = require("../../../../Ui/InputDistribute/InputMappingsDefine"),
    UiLayer_1 = require("../../../../Ui/UiLayer"),
    LevelSequencePlayer_1 = require("../../../Common/LevelSequencePlayer"),
    CombineKeyItem_1 = require("../KeyItem/CombineKeyItem");
class GrapplingHookPoint extends UiPanelBase_1.UiPanelBase {
    constructor(e, t) {
        super(), this.Due = new UE.VectorDouble, this.S$e = (0, puerts_1.$ref)(void 0), this.R$e = void 0, this
            .Flg = !0, this.SPe = void 0, this.Qtt = void 0, this.Wef = e => {
                this.yiC()
            }, this.Xht = e => {
                e && "LevelD" !== e.PlotLevel && "Prompt" !== e.PlotLevel && this.DisableMarker()
            }, this.Yht = e => {
                this.EnableMarker()
            }, this.R$e = Global_1.Global.CharacterController, this.Due.X = e.X, this.Due.Y = e.Y, this.Due.Z =
            e.Z, this.CreateThenShowByResourceIdAsync("UiItem_Gousuo", t, !0)
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UIItem],
            [3, UE.UINiagara]
        ], Info_1.Info.IsInTouch() || this.ComponentRegisterInfos.push([4, UE.UIItem])
    }
    async OnBeforeStartAsync() {
        var e;
        Info_1.Info.IsInTouch() || ((e = this.GetItem(4))
            .SetUIActive(!1), this.Qtt = new CombineKeyItem_1.CombineKeyItem, this.Qtt.SkipDestroyActor = !
            0, await this.Qtt.CreateByActorAsync(e.GetOwner()))
    }
    OnStart() {
        this.SPe = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem), this.GetItem(0)
            .SetUIActive(!1), this.GetItem(1)
            .SetUIActive(!1), this.GetItem(2)
            .SetUIActive(!1), this.Flg && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 79,
                    "钩锁点可用状态变化, 显示交互提示"), this.Qtt?.GetRootItem()
                .SetUIActive(!0)), this.yiC(), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName
                .BattleUiMotorcycleStateChanged, this.Wef), EventSystem_1.EventSystem.Add(EventDefine_1
                .EEventName.PlotNetworkStart, this.Xht), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName
                .PlotNetworkEnd, this.Yht)
    }
    yiC() {
        this.Qtt && (ModelManager_1.ModelManager.BattleUiModel.MotorcycleData.IsDriving ? this.Qtt
            .RefreshAction(InputMappingsDefine_1.actionMappings.载具探索工具) : this.Qtt.RefreshAction(
                InputMappingsDefine_1.actionMappings.幻象1))
    }
    EnableMarker() {
        this.Flg || (this.Flg = !0, Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 79,
            "钩锁点可用状态变化, 显示交互提示"), this.Qtt?.GetRootItem()
            .SetUIActive(!0))
    }
    DisableMarker() {
        this.Flg && (this.Flg = !1, Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 79,
            "钩锁点可用状态变化, 隐藏交互提示"), this.Qtt?.GetRootItem()
            .SetUIActive(!1))
    }
    UpdateHookPointLocation(e) {
        this.Due.Set(e.X, e.Y, e.Z)
    }
    OnBeforeDestroy() {
        this.SPe && (this.SPe.Clear(), this.SPe = void 0), this.Qtt && (this.Qtt.Destroy(), this.Qtt = void 0),
            EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.BattleUiMotorcycleStateChanged, this.Wef) &&
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.BattleUiMotorcycleStateChanged, this.Wef),
            EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.PlotNetworkStart, this.Xht) && EventSystem_1
            .EventSystem.Remove(EventDefine_1.EEventName.PlotNetworkStart, this.Xht), EventSystem_1.EventSystem
            .Has(EventDefine_1.EEventName.PlotNetworkEnd, this.Yht) && EventSystem_1.EventSystem.Remove(
                EventDefine_1.EEventName.PlotNetworkEnd, this.Yht)
    }
    AfterTick() {
        var e;
        this.Flg && (e = this.elt(this.Due)) && this.Ad(e)
    }
    Ad(e) {
        this.RootItem?.SetAnchorOffset(e)
    }
    elt(e) {
        if (UE.GameplayStatics.D_ProjectWorldToScreen(this.R$e, e, this.S$e)) return e = (0, puerts_1.$unref)(
                this.S$e), UiLayer_1.UiLayer.UiRootItem.GetCanvasScaler()
            .ConvertPositionFromViewportToLGUICanvas(e)
    }
}
exports.GrapplingHookPoint = GrapplingHookPoint;
//# sourceMappingURL=GrapplingHookPoint.js.map
