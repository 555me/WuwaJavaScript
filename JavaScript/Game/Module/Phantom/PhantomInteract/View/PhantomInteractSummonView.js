"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PhantomInteractSummonView = void 0;
const UE = require("ue"),
    CustomPromise_1 = require("../../../../../Core/Common/CustomPromise"),
    Info_1 = require("../../../../../Core/Common/Info"),
    Log_1 = require("../../../../../Core/Common/Log"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    EffectSystem_1 = require("../../../../Effect/EffectSystem"),
    GlobalData_1 = require("../../../../GlobalData"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    RedDotController_1 = require("../../../../RedDot/RedDotController"),
    UiViewBase_1 = require("../../../../Ui/Base/UiViewBase"),
    PopupCaptionItem_1 = require("../../../../Ui/Common/PopupCaptionItem"),
    UiManager_1 = require("../../../../Ui/UiManager"),
    LevelSequencePlayer_1 = require("../../../Common/LevelSequencePlayer"),
    SceneTeamEvent_1 = require("../../../SceneTeam/SceneTeamEvent"),
    PhantomInteractController_1 = require("../PhantomInteractController"),
    PhantomInteractViewModel_1 = require("../PhantomInteractViewModel"),
    PhantomInteractDetailPanel_1 = require("./PhantomInteractDetailPanel"),
    PhantomInteractListPanel_1 = require("./PhantomInteractListPanel"),
    POST_FX_PATH = "/Game/Aki/Effect/EffectGroup/Common/DA_Fx_Group_Post_SimpleLight.DA_Fx_Group_Post_SimpleLight";
class PhantomInteractSummonView extends UiViewBase_1.UiViewBase {
        constructor() {
            super(...arguments), this.lqe = void 0, this.mMf = void 0, this.uQf = void 0, this.bMf = !1, this.wMf =
                new PhantomInteractViewModel_1.PhantomInteractDetailViewModel, this.rGi = void 0, this.Hea = void 0,
                this.EGf = void 0, this.Esg = 0, this.g_p = new Map, this.Vgt = () => {
                    this.CloseMe()
                }, this.pMf = e => {
                    this.mMf.SetSelectedItem(e.ItemIndex), 0 < e.MonsterId ? (PhantomInteractController_1
                            .PhantomInteractController.BeginVisionSkill(e.MonsterId), this.CloseMe()) :
                        PhantomInteractController_1.PhantomInteractController.OpenPhantomVisionEditView(e.ItemIndex,
                            !0)
                }, this.Isg = (e, t) => {
                    !t || this.bMf && this.Esg === e.MonsterId || (t = ModelManager_1.ModelManager
                        .PhantomInteractModel.EditViewModel.GridViewModelMap.get(e.MonsterId), this.mMf
                        ?.SetSelectedItem(e.ItemIndex), this.wMf.RefreshData(t), this.uQf?.RefreshDetailPanel(!
                            0, this.wMf), this.Esg = e.MonsterId, this.bMf = !0)
                }, this.TMf = (e, t) => {
                    t = t && 0 < (e?.MonsterId ?? 0);
                    t && !this.bMf ? (e = ModelManager_1.ModelManager.PhantomInteractModel.EditViewModel
                        .GridViewModelMap.get(e.MonsterId), this.wMf.RefreshData(e), this.uQf
                        ?.RefreshDetailPanel(!0, this.wMf)) : this.uQf?.RefreshDetailPanel(!1), this.bMf = t
                }, this.hWf = () => {
                    this.bMf ? (this.bMf = !1, this.uQf?.RefreshDetailPanel(!1), this.mMf?.SetSelectedItem(-1)) :
                        this.CloseMe()
                }, this.Lwe = () => {
                    this.prp(), UiManager_1.UiManager.ResetToBattleView()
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
            var e = [],
                t = (this.lqe = new PopupCaptionItem_1.PopupCaptionItem(this.GetItem(1)), this.lqe.SetCloseCallBack(
                    this.Vgt), this.mMf = new PhantomInteractListPanel_1.PhantomInteractListPanel(Info_1.Info
                    .IsInTouch()), this.GetItem(0)),
                t = (t && (t = this.mMf.CreateByActorAsync(t.GetOwner()), e.push(t)), this.uQf =
                    new PhantomInteractDetailPanel_1.PhantomInteractDetailPanelGroup, this.uQf.CreateWithParent(this
                        .GetItem(5))),
                t = (e.push(t), this.rGi = this.GetItem(6), e.push(this.IBf(POST_FX_PATH)), await Promise.all(e),
                    this.mMf.SetUiActive(!0), this.mMf.OnClickCb = this.pMf, Info_1.Info.IsInTouch() ? this.Isg :
                    this.TMf);
            this.mMf.OnHoverCb = t, this.Hea = new LevelSequencePlayer_1.LevelSequencePlayer(this.GetRootItem())
        }
        async IBf(e) {
            const i = new CustomPromise_1.CustomPromise;
            var t = new UE.TransformDouble,
                n = ModelManager_1.ModelManager.SceneTeamModel?.GetCurrentEntity?.Entity;
            n && t.SetLocation(n.GetComponent(1)
                .ActorLocation), this.EGf = EffectSystem_1.EffectSystem.SpawnEffect(GlobalData_1.GlobalData
                .World, t, e, "PhantomInteractSummonView_PreloadSceneEffect", void 0, 3, void 0, (e, t) => {
                    5 === e ? Log_1.Log.CheckDebug() && Log_1.Log.Debug("PhantomInteraction", 95, "特效加载成功", [
                        "result", e
                    ], ["handle", t]) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("PhantomInteraction", 95,
                        "[PhantomInteractSummonView.PreloadSceneEffect] 特效预加载失败", ["result", e], ["handle",
                            t
                        ]), i.SetResult()
                }, void 0, !1), 0 === this.EGf && i.SetResult(), await i.Promise
        }
        OnBeforeDestroy() {
            this.Hea?.Clear(), this.Hea = void 0, this.EGf && (EffectSystem_1.EffectSystem.StopEffectById(this.EGf,
                "PhantomInteractSummonView_Destroy", !0), this.EGf = void 0)
        }
        OnStart() {
            var e = Info_1.Info.IsInTouch();
            this.GetItem(3)
                .SetUIActive(e), ModelManager_1.ModelManager.PhantomInteractModel.DisableAutoExposureOnViewOpen()
        }
        OnAddEventListener() {
            EventSystem_1.EventSystem.HasWithTarget(SceneTeamEvent_1.SceneTeam.Local, EventDefine_1.EEventName
                .CharBeHitLocal, this.Lwe) || EventSystem_1.EventSystem.AddWithTarget(SceneTeamEvent_1.SceneTeam
                .Local, EventDefine_1.EEventName.CharBeHitLocal, this.Lwe)
        }
        OnRemoveEventListener() {
            this.prp()
        }
        OnBeforeShow() {
            var e = ModelManager_1.ModelManager.PhantomInteractModel;
            this.Refresh(e.InteractInfoData), this.uQf?.RefreshDetailPanel(!1), this.mMf?.SetSelectedItem(-1), this
                .rGi && RedDotController_1.RedDotController.BindRedDot("RedDotPhantomInteractEditEntry", this.rGi),
                this.f_p(!1)
        }
        OnAfterHide() {
            this.rGi && RedDotController_1.RedDotController.UnBindGivenUi("RedDotPhantomInteractEditEntry", this
                .rGi), this.f_p(!0)
        }
        OnAfterDestroy() {
            ModelManager_1.ModelManager.PhantomInteractModel?.ReEnableAutoExposureOnViewClose()
        }
        Refresh(e) {
            this.mMf.Refresh(e.EquippedVisionData, !1, !1)
        }
        prp() {
            EventSystem_1.EventSystem.HasWithTarget(SceneTeamEvent_1.SceneTeam.Local, EventDefine_1.EEventName
                .CharBeHitLocal, this.Lwe) && EventSystem_1.EventSystem.RemoveWithTarget(SceneTeamEvent_1
                .SceneTeam.Local, EventDefine_1.EEventName.CharBeHitLocal, this.Lwe)
        }
        f_p(e) {
            for (const n of ModelManager_1.ModelManager.SceneTeamModel.GetTeamEntities()) {
                var t, i = n.Entity;
                i && !i.GetComponent(3)
                    ?.IsAutonomousProxy && (e ? void 0 !== (t = this.g_p.get(i.Id)) && (i.Enable(t,
                        "PhantomInteractSummonView_Show"), this.g_p.delete(i.Id)) : (t = i.Disable(
                        "PhantomInteractSummonView_Show"), this.g_p.set(i.Id, t)))
            }
            e && this.g_p.clear()
        }
    }(exports.PhantomInteractSummonView = PhantomInteractSummonView)
    .LMf = () => {
        PhantomInteractController_1.PhantomInteractController.OpenPhantomVisionEditView(0, !0)
    };
//# sourceMappingURL=PhantomInteractSummonView.js.map
