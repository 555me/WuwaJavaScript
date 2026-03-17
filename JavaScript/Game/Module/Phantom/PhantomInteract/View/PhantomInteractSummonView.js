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
        super(...arguments), this.lqe = void 0, this.mMf = void 0, this.uQf = void 0, this.bMf = !1, this.wMf = new PhantomInteractViewModel_1.PhantomInteractDetailViewModel, this.rGi = void 0, this.Hea = void 0, this.EGf = void 0, this.Esg = 0, this.Vgt = () => {
            this.CloseMe()
        }, this.pMf = t => {
            this.mMf.SetSelectedItem(t.ItemIndex), 0 < t.MonsterId ? (PhantomInteractController_1.PhantomInteractController.BeginVisionSkill(t.MonsterId), this.CloseMe()) : PhantomInteractController_1.PhantomInteractController.OpenPhantomVisionEditView(t.ItemIndex, !0)
        }, this.Isg = (t, e) => {
            !e || this.bMf && this.Esg === t.MonsterId || (e = ModelManager_1.ModelManager.PhantomInteractModel.EditViewModel.GridViewModelMap.get(t.MonsterId), this.mMf?.SetSelectedItem(t.ItemIndex), this.wMf.RefreshData(e), this.uQf?.RefreshDetailPanel(!0, this.wMf), this.Esg = t.MonsterId, this.bMf = !0)
        }, this.TMf = (t, e) => {
            e = e && 0 < (t?.MonsterId ?? 0);
            e && !this.bMf ? (t = ModelManager_1.ModelManager.PhantomInteractModel.EditViewModel.GridViewModelMap.get(t.MonsterId), this.wMf.RefreshData(t), this.uQf?.RefreshDetailPanel(!0, this.wMf)) : this.uQf?.RefreshDetailPanel(!1), this.bMf = e
        }, this.hWf = () => {
            this.bMf ? (this.bMf = !1, this.uQf?.RefreshDetailPanel(!1), this.mMf?.SetSelectedItem(-1)) : this.CloseMe()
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
            [2, PhantomInteractSummonView.LMf],
            [7, this.hWf]
        ]
    }
    async OnBeforeStartAsync() {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Phantom", 95, "PhantomVisionEditView OnBeforeStartAsync");
        var t = [],
            e = (this.lqe = new PopupCaptionItem_1.PopupCaptionItem(this.GetItem(1)), this.lqe.SetCloseCallBack(this.Vgt), this.mMf = new PhantomInteractListPanel_1.PhantomInteractListPanel(Info_1.Info.IsInTouch()), this.GetItem(0)),
            e = (e && (e = this.mMf.CreateByActorAsync(e.GetOwner()), t.push(e)), this.uQf = new PhantomInteractDetailPanel_1.PhantomInteractDetailPanelGroup, this.uQf.CreateWithParent(this.GetItem(5))),
            e = (t.push(e), this.rGi = this.GetItem(6), t.push(this.IBf(POST_FX_PATH)), await Promise.all(t), this.mMf.SetUiActive(!0), this.mMf.OnClickCb = this.pMf, Info_1.Info.IsInTouch() ? this.Isg : this.TMf);
        this.mMf.OnHoverCb = e, this.Hea = new LevelSequencePlayer_1.LevelSequencePlayer(this.GetRootItem())
    }
    async IBf(t) {
        const o = new CustomPromise_1.CustomPromise;
        var e = new UE.TransformDouble,
            i = ModelManager_1.ModelManager.SceneTeamModel?.GetCurrentEntity?.Entity;
        i && e.SetLocation(i.GetComponent(1).ActorLocation), this.EGf = EffectSystem_1.EffectSystem.SpawnEffect(GlobalData_1.GlobalData.World, e, t, "PhantomInteractSummonView_PreloadSceneEffect", void 0, 3, void 0, (t, e) => {
            5 === t ? Log_1.Log.CheckDebug() && Log_1.Log.Debug("PhantomInteraction", 95, "特效加载成功", ["result", t], ["handle", e]) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("PhantomInteraction", 95, "[PhantomInteractSummonView.PreloadSceneEffect] 特效预加载失败", ["result", t], ["handle", e]), o.SetResult()
        }, void 0, !1), 0 === this.EGf && o.SetResult(), await o.Promise
    }
    OnBeforeDestroy() {
        this.Hea?.Clear(), this.Hea = void 0, this.EGf && (EffectSystem_1.EffectSystem.StopEffectById(this.EGf, "PhantomInteractSummonView_Destroy", !0), this.EGf = void 0)
    }
    OnStart() {
        var t = Info_1.Info.IsInTouch();
        this.GetItem(3).SetUIActive(t), ModelManager_1.ModelManager.PhantomInteractModel.DisableAutoExposureOnViewOpen()
    }
    OnBeforeShow() {
        var t = ModelManager_1.ModelManager.PhantomInteractModel;
        this.Refresh(t.InteractInfoData), this.uQf?.RefreshDetailPanel(!1), this.mMf?.SetSelectedItem(-1), this.rGi && RedDotController_1.RedDotController.BindRedDot("RedDotPhantomInteractEditEntry", this.rGi)
    }
    OnAfterHide() {
        this.rGi && RedDotController_1.RedDotController.UnBindGivenUi("RedDotPhantomInteractEditEntry", this.rGi)
    }
    OnAfterDestroy() {
        ModelManager_1.ModelManager.PhantomInteractModel?.ReEnableAutoExposureOnViewClose()
    }
    Refresh(t) {
        this.mMf.Refresh(t.EquippedVisionData, !1, !1)
    }
}(exports.PhantomInteractSummonView = PhantomInteractSummonView).LMf = () => {
    PhantomInteractController_1.PhantomInteractController.OpenPhantomVisionEditView(0, !0)
};
//# sourceMappingURL=PhantomInteractSummonView.js.map