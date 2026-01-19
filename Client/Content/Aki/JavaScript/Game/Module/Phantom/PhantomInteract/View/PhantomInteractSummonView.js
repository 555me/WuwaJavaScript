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
        super(...arguments), this.lqe = void 0, this.mgf = void 0, this.P5f = void 0, this.bgf = !1, this.Rgf = new PhantomInteractViewModel_1.PhantomInteractDetailViewModel, this.rGi = void 0, this.Hea = void 0, this.NUf = void 0, this.aQf = 0, this.Vgt = () => {
            this.CloseMe()
        }, this.pgf = t => {
            this.mgf.SetSelectedItem(t.ItemIndex), 0 < t.MonsterId ? (PhantomInteractController_1.PhantomInteractController.BeginVisionSkill(t.MonsterId), this.CloseMe()) : PhantomInteractController_1.PhantomInteractController.OpenPhantomVisionEditView(t.ItemIndex, !0)
        }, this.hQf = (t, e) => {
            !e || this.bgf && this.aQf === t.MonsterId || (e = ModelManager_1.ModelManager.PhantomInteractModel.EditViewModel.GridViewModelMap.get(t.MonsterId), this.mgf?.SetSelectedItem(t.ItemIndex), this.Rgf.RefreshData(e), this.P5f?.RefreshDetailPanel(!0, this.Rgf), this.aQf = t.MonsterId, this.bgf = !0)
        }, this.Tgf = (t, e) => {
            e = e && 0 < (t?.MonsterId ?? 0);
            e && !this.bgf ? (t = ModelManager_1.ModelManager.PhantomInteractModel.EditViewModel.GridViewModelMap.get(t.MonsterId), this.Rgf.RefreshData(t), this.P5f?.RefreshDetailPanel(!0, this.Rgf)) : this.P5f?.RefreshDetailPanel(!1), this.bgf = e
        }, this.x4f = () => {
            this.bgf ? (this.bgf = !1, this.P5f?.RefreshDetailPanel(!1), this.mgf?.SetSelectedItem(-1)) : this.CloseMe()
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
            [2, PhantomInteractSummonView.Lgf],
            [7, this.x4f]
        ]
    }
    async OnBeforeStartAsync() {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Phantom", 95, "PhantomVisionEditView OnBeforeStartAsync");
        var t = [],
            e = (this.lqe = new PopupCaptionItem_1.PopupCaptionItem(this.GetItem(1)), this.lqe.SetCloseCallBack(this.Vgt), this.mgf = new PhantomInteractListPanel_1.PhantomInteractListPanel(Info_1.Info.IsInTouch()), this.GetItem(0)),
            e = (e && (e = this.mgf.CreateByActorAsync(e.GetOwner()), t.push(e)), this.P5f = new PhantomInteractDetailPanel_1.PhantomInteractDetailPanelGroup, this.P5f.CreateWithParent(this.GetItem(5))),
            e = (t.push(e), this.rGi = this.GetItem(6), t.push(this.cLf(POST_FX_PATH)), await Promise.all(t), this.mgf.SetUiActive(!0), this.mgf.OnClickCb = this.pgf, Info_1.Info.IsInTouch() ? this.hQf : this.Tgf);
        this.mgf.OnHoverCb = e, this.Hea = new LevelSequencePlayer_1.LevelSequencePlayer(this.GetRootItem())
    }
    async cLf(t) {
        const o = new CustomPromise_1.CustomPromise;
        var e = new UE.TransformDouble,
            i = ModelManager_1.ModelManager.SceneTeamModel?.GetCurrentEntity?.Entity;
        i && e.SetLocation(i.GetComponent(1).ActorLocation), this.NUf = EffectSystem_1.EffectSystem.SpawnEffect(GlobalData_1.GlobalData.World, e, t, "PhantomInteractSummonView_PreloadSceneEffect", void 0, 3, void 0, (t, e) => {
            5 === t ? Log_1.Log.CheckDebug() && Log_1.Log.Debug("PhantomInteraction", 95, "特效加载成功", ["result", t], ["handle", e]) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("PhantomInteraction", 95, "[PhantomInteractSummonView.PreloadSceneEffect] 特效预加载失败", ["result", t], ["handle", e]), o.SetResult()
        }, void 0, !1), 0 === this.NUf && o.SetResult(), await o.Promise
    }
    OnBeforeDestroy() {
        this.Hea?.Clear(), this.Hea = void 0, this.NUf && (EffectSystem_1.EffectSystem.StopEffectById(this.NUf, "PhantomInteractSummonView_Destroy", !0), this.NUf = void 0)
    }
    OnStart() {
        var t = Info_1.Info.IsInTouch();
        this.GetItem(3).SetUIActive(t), ModelManager_1.ModelManager.PhantomInteractModel.DisableAutoExposureOnViewOpen()
    }
    OnBeforeShow() {
        var t = ModelManager_1.ModelManager.PhantomInteractModel;
        this.Refresh(t.InteractInfoData), this.P5f?.RefreshDetailPanel(!1), this.mgf?.SetSelectedItem(-1), this.rGi && RedDotController_1.RedDotController.BindRedDot("RedDotPhantomInteractEditEntry", this.rGi)
    }
    OnAfterHide() {
        this.rGi && RedDotController_1.RedDotController.UnBindGivenUi("RedDotPhantomInteractEditEntry", this.rGi)
    }
    OnAfterDestroy() {
        ModelManager_1.ModelManager.PhantomInteractModel?.ReEnableAutoExposureOnViewClose()
    }
    Refresh(t) {
        this.mgf.Refresh(t.EquippedVisionData, !1, !1)
    }
}(exports.PhantomInteractSummonView = PhantomInteractSummonView).Lgf = () => {
    PhantomInteractController_1.PhantomInteractController.OpenPhantomVisionEditView(0, !0)
};
//# sourceMappingURL=PhantomInteractSummonView.js.map