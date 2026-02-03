"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PhantomInteractSummonView = void 0;
const UE = require("ue"),
    CustomPromise_1 = require("../../../../../Core/Common/CustomPromise"),
    Info_1 = require("../../../../../Core/Common/Info"),
    Log_1 = require("../../../../../Core/Common/Log"),
    EffectSystem_1 = require("../../../../Effect/EffectSystem"),
    GlobalData_1 = require("../../../../GlobalData"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    RedDotController_1 = require("../../../../RedDot/RedDotController"),
    UiViewBase_1 = require("../../../../Ui/Base/UiViewBase"),
    PopupCaptionItem_1 = require("../../../../Ui/Common/PopupCaptionItem"),
    LevelSequencePlayer_1 = require("../../../Common/LevelSequencePlayer"),
    PhantomInteractController_1 = require("../PhantomInteractController"),
    PhantomInteractViewModel_1 = require("../PhantomInteractViewModel"),
    PhantomInteractDetailPanel_1 = require("./PhantomInteractDetailPanel"),
    PhantomInteractListPanel_1 = require("./PhantomInteractListPanel"),
    POST_FX_PATH = "/Game/Aki/Effect/EffectGroup/Common/DA_Fx_Group_Post_SimpleLight.DA_Fx_Group_Post_SimpleLight";
class PhantomInteractSummonView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.lqe = void 0, this.ZSf = void 0, this._Qf = void 0, this.uMf = !1, this.cMf = new PhantomInteractViewModel_1.PhantomInteractDetailViewModel, this.rGi = void 0, this.Hea = void 0, this.MGf = void 0, this.Rsg = 0, this.Vgt = () => {
            this.CloseMe()
        }, this.rMf = t => {
            this.ZSf.SetSelectedItem(t.ItemIndex), 0 < t.MonsterId ? (PhantomInteractController_1.PhantomInteractController.BeginVisionSkill(t.MonsterId), this.CloseMe()) : PhantomInteractController_1.PhantomInteractController.OpenPhantomVisionEditView(t.ItemIndex, !0)
        }, this.Lsg = (t, e) => {
            !e || this.uMf && this.Rsg === t.MonsterId || (e = ModelManager_1.ModelManager.PhantomInteractModel.EditViewModel.GridViewModelMap.get(t.MonsterId), this.ZSf?.SetSelectedItem(t.ItemIndex), this.cMf.RefreshData(e), this._Qf?.RefreshDetailPanel(!0, this.cMf), this.Rsg = t.MonsterId, this.uMf = !0)
        }, this._Mf = (t, e) => {
            e = e && 0 < (t?.MonsterId ?? 0);
            e && !this.uMf ? (t = ModelManager_1.ModelManager.PhantomInteractModel.EditViewModel.GridViewModelMap.get(t.MonsterId), this.cMf.RefreshData(t), this._Qf?.RefreshDetailPanel(!0, this.cMf)) : this._Qf?.RefreshDetailPanel(!1), this.uMf = e
        }, this.aWf = () => {
            this.uMf ? (this.uMf = !1, this._Qf?.RefreshDetailPanel(!1), this.ZSf?.SetSelectedItem(-1)) : this.CloseMe()
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UIButtonComponent],
            [3, UE.UIItem],
            [4, UE.UIText],
            [5, UE.UIItem],
            [6, UE.UIItem],
            [7, UE.UIButtonComponent]
        ], this.BtnBindInfo = [
            [2, PhantomInteractSummonView.mMf],
            [7, this.aWf]
        ]
    }
    async OnBeforeStartAsync() {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Phantom", 95, "PhantomVisionEditView OnBeforeStartAsync");
        var t = [],
            e = (this.lqe = new PopupCaptionItem_1.PopupCaptionItem(this.GetItem(1)), this.lqe.SetCloseCallBack(this.Vgt), this.ZSf = new PhantomInteractListPanel_1.PhantomInteractListPanel(Info_1.Info.IsInTouch()), this.GetItem(0)),
            e = (e && (e = this.ZSf.CreateByActorAsync(e.GetOwner()), t.push(e)), this._Qf = new PhantomInteractDetailPanel_1.PhantomInteractDetailPanelGroup, this._Qf.CreateWithParent(this.GetItem(5))),
            e = (t.push(e), this.rGi = this.GetItem(6), t.push(this.EBf(POST_FX_PATH)), await Promise.all(t), this.ZSf.SetUiActive(!0), this.ZSf.OnClickCb = this.rMf, Info_1.Info.IsInTouch() ? this.Lsg : this._Mf);
        this.ZSf.OnHoverCb = e, this.Hea = new LevelSequencePlayer_1.LevelSequencePlayer(this.GetRootItem())
    }
    async EBf(t) {
        const o = new CustomPromise_1.CustomPromise;
        var e = new UE.TransformDouble,
            i = ModelManager_1.ModelManager.SceneTeamModel?.GetCurrentEntity?.Entity;
        i && e.SetLocation(i.GetComponent(1).ActorLocation), this.MGf = EffectSystem_1.EffectSystem.SpawnEffect(GlobalData_1.GlobalData.World, e, t, "PhantomInteractSummonView_PreloadSceneEffect", void 0, 3, void 0, (t, e) => {
            5 === t ? Log_1.Log.CheckDebug() && Log_1.Log.Debug("PhantomInteraction", 95, "特效加载成功", ["result", t], ["handle", e]) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("PhantomInteraction", 95, "[PhantomInteractSummonView.PreloadSceneEffect] 特效预加载失败", ["result", t], ["handle", e]), o.SetResult()
        }, void 0, !1), 0 === this.MGf && o.SetResult(), await o.Promise
    }
    OnBeforeDestroy() {
        this.Hea?.Clear(), this.Hea = void 0, this.MGf && (EffectSystem_1.EffectSystem.StopEffectById(this.MGf, "PhantomInteractSummonView_Destroy", !0), this.MGf = void 0)
    }
    OnStart() {
        var t = Info_1.Info.IsInTouch();
        this.GetItem(3).SetUIActive(t), ModelManager_1.ModelManager.PhantomInteractModel.DisableAutoExposureOnViewOpen()
    }
    OnBeforeShow() {
        var t = ModelManager_1.ModelManager.PhantomInteractModel;
        this.Refresh(t.InteractInfoData), this._Qf?.RefreshDetailPanel(!1), this.ZSf?.SetSelectedItem(-1), this.rGi && RedDotController_1.RedDotController.BindRedDot("RedDotPhantomInteractEditEntry", this.rGi)
    }
    OnAfterHide() {
        this.rGi && RedDotController_1.RedDotController.UnBindGivenUi("RedDotPhantomInteractEditEntry", this.rGi)
    }
    OnAfterDestroy() {
        ModelManager_1.ModelManager.PhantomInteractModel?.ReEnableAutoExposureOnViewClose()
    }
    Refresh(t) {
        this.ZSf.Refresh(t.EquippedVisionData, !1, !1)
    }
}(exports.PhantomInteractSummonView = PhantomInteractSummonView).mMf = () => {
    PhantomInteractController_1.PhantomInteractController.OpenPhantomVisionEditView(0, !0)
};
//# sourceMappingURL=PhantomInteractSummonView.js.map