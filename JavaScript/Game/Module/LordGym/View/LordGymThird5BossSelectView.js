"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LordGymThird5BossSelectView = void 0;
const UE = require("ue"),
    CustomPromise_1 = require("../../../../Core/Common/CustomPromise"),
    LordGymEntranceById_1 = require("../../../../Core/Define/ConfigQuery/LordGymEntranceById"),
    EffectSystem_1 = require("../../../Effect/EffectSystem"),
    GlobalData_1 = require("../../../GlobalData"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiManager_1 = require("../../../Ui/UiManager"),
    ConfirmBoxDefine_1 = require("../../ConfirmBox/ConfirmBoxDefine"),
    InstanceDungeonEntranceController_1 = require("../../InstanceDungeon/InstanceDungeonEntranceController"),
    PayShopDefine_1 = require("../../PayShop/PayShopDefine"),
    UiSceneManager_1 = require("../../UiComponent/UiSceneManager"),
    LordGymLordEntranceSelectView_1 = require("./LordGymLordEntranceSelectView"),
    LordGymThirdBossItem_1 = require("./LordGymThirdBossItem");
class LordGymThird5BossSelectView extends LordGymLordEntranceSelectView_1.LordGymLordEntranceSelectView {
    constructor() {
        super(...arguments), this.Jzf = !1, this.ShopTextId = "BossChanllengeShop", this.ConfirmTextId =
            "BossChanllengeStart", this.ShopTabIndex = PayShopDefine_1.LORD_GYM_THIRD5_TAB_INDEX, this.c1o =
            new UE.TransformDouble(new UE.Rotator(0, 0, 0), new UE.VectorDouble(0, 0, 0), new UE.VectorDouble(1,
                1, 1)), this.EBf = 0, this.I5t = () => {
                var e = new ConfirmBoxDefine_1.ConfirmBoxDataNew(536);
                e.FunctionMap.set(2, () => {
                        ControllerHolder_1.ControllerHolder.LordGymController.IsInLordGymDungeon() ?
                            ControllerHolder_1.ControllerHolder.InstanceDungeonEntranceController
                            .LeaveInstanceDungeon()
                            .finally(() => {
                                this.CloseMe()
                            }) : this.CloseMe()
                    }), e.IsEscViewTriggerCallBack = !1, ControllerHolder_1.ControllerHolder
                    .ConfirmBoxController.ShowConfirmBoxNew(e)
            }
    }
    OnRegisterComponent() {
        super.OnRegisterComponent(), this.ComponentRegisterInfos.push([6, UE.UIItem]), this
            .ComponentRegisterInfos.push([7, UE.UIVerticalLayout])
    }
    OpenSelectView() {
        ModelManager_1.ModelManager.LordGymModel.EntranceEntityId = this.SelectedEntranceId;
        var e = {
                LordEntranceSetId: this.EntranceSetId,
                LordEntranceId: this.SelectedEntranceId,
                IsPlaySpecialSequence: !1
            },
            t = ModelManager_1.ModelManager.LordGymModel.GetLordGymThird5BossSequenceActor();
        t && t.SequencePlayer?.Play(), UiManager_1.UiManager.OpenView("LordGymThird5DifficultySelectView", e,
        () => {
                UiManager_1.UiManager.CloseView("LordGymThird5BossSelectView")
            })
    }
    OnStart() {
        this.LordEntranceList && 7 < this.LordEntranceList.length && (this.GetVerticalLayout(7)
                .SetAlign(0), this.GetVerticalLayout(7)
                .SetHeightFitToChildren(!0)), this.CaptionItem?.SetHomeBtnShowState(!1), this.CaptionItem
            ?.SetCloseCallBack(this.I5t), this.OpenParam?.IsPlaySpecialSequence ? this.UiViewSequence
            .StartSequenceName = "StartZ" : this.UiViewSequence.StartSequenceName = "Start01"
    }
    GetBlackScreenTypeOnOpenViewLoadScene() {
        return this.OpenParam?.NeedBlackScreenAnim ? "Start" : "None"
    }
    InitSelect() {}
    async OnBeforeStartAsync() {
        var e;
        await super.OnBeforeStartAsync(), UiSceneManager_1.UiSceneManager.HasLordSkeletalHandle() ||
            UiSceneManager_1.UiSceneManager.InitLordSkeletalHandle(), await this.InitSelectAsync(), this
            .OpenParam?.IsPlaySpecialSequence && (e = LordGymEntranceById_1.configLordGymEntranceById.GetConfig(
                this.SelectedEntranceId))
            ?.LordUISceneEffect && await this.IBf(e.LordUISceneEffect)
    }
    async IBf(e) {
        const r = new CustomPromise_1.CustomPromise;
        EffectSystem_1.EffectSystem.SpawnEffect(GlobalData_1.GlobalData.World, this.c1o, e,
            "LordGymSceneEffect", void 0, 1, void 0, (e, t) => {
                r.SetResult()
            }, void 0, !0, !1), await r.Promise
    }
    async InitSelectAsync() {
        let e = 0,
            t = 0;
        0 < ModelManager_1.ModelManager.LordGymModel.EntranceEntityId && UiSceneManager_1.UiSceneManager
            .HasLordSkeletalHandle() ? (t = ModelManager_1.ModelManager.LordGymModel.EntranceEntityId, e = this
                .LordEntranceList.indexOf(t)) : 0 < (t = ModelManager_1.ModelManager.LordGymModel
                .LastChallengeLordEntranceId) && (e = this.LordEntranceList.indexOf(t)), e = e < 0 ? 0 : e,
            await this.SelectLordEntranceByIndexAsync(e), this.RefreshLordGymCurrency();
        var r = ModelManager_1.ModelManager.LordGymModel;
        for (const n of this.LordEntranceList) r.RecordNewLordGymEntrance(n)
    }
    CreateItem() {
        var e = new LordGymThirdBossItem_1.LordGymThirdBossItem;
        return e.OnToggleClick = this.OnLordEntranceToggleClick, e.CanExecuteChangeCallBack = this
            .CanLordEntranceToggleChange, e
    }
    ReBuildLordEntranceList() {
        this.LordEntranceList && this.LordEntranceList.length < 2 && this.LordEntranceList.push(0)
    }
    OnHandleLoadScene() {
        var e;
        UiSceneManager_1.UiSceneManager.HasLordSkeletalHandle() ? ControllerHolder_1.ControllerHolder
            .LordGymController.CreateLordModelByEntranceId() : (UiSceneManager_1.UiSceneManager
                .InitLordSkeletalHandle(), ControllerHolder_1.ControllerHolder.LordGymController
                .CreateLordModelByEntranceId(), ControllerHolder_1.ControllerHolder.LordGymController
                .LoadLordModelByEntranceId(this.SelectedEntranceId, !0, !0)), this.OpenParam
            ?.IsPlaySpecialSequence && !this.Jzf && (e = LordGymEntranceById_1.configLordGymEntranceById
                .GetConfig(this.SelectedEntranceId))
            ?.LordUISceneEffect && (this.EBf = EffectSystem_1.EffectSystem.SpawnEffect(GlobalData_1.GlobalData
                .World, this.c1o, e.LordUISceneEffect, "LordGymSceneEffect", void 0, 1)), ControllerHolder_1
            .ControllerHolder.LordGymController.PlayLordModelMaterialAnimationByEntranceId(this
                .SelectedEntranceId, void 0, void 0, this.Jzf, !this.Jzf), this.Jzf = !0
    }
    async OnHandlePostLoadSceneAsync(e) {
        this.OpenParam?.IsPlaySpecialSequence && !e || e && await ModelManager_1.ModelManager.LordGymModel
            .EnterLordGymThird5BossScene(!1)
    }
    async OnHandlePreReleaseSceneAsync(e) {
        return e && (ModelManager_1.ModelManager.LordGymModel.ExitLordGymThird5BossScene(), ModelManager_1
            .ModelManager.LordGymModel.DestroyLordGymThird5BossSequenceActor()), Promise.resolve()
    }
    OnHandleReleaseScene() {
        UiSceneManager_1.UiSceneManager.DestroyLordSkeletalHandle(), EffectSystem_1.EffectSystem.IsValid(this
            .EBf) && (EffectSystem_1.EffectSystem.StopEffectById(this.EBf,
            "[LordGymThird5BossSelectView.OnBeforeDestroy]", !0), this.EBf = 0)
    }
    SelectLordEntranceByIndex(e) {
        var t = this.LordEntranceList[e];
        0 !== t && (this.LordEntranceScrollView?.GetGenericLayout()
            ?.SelectGridProxy(e), this.SelectedEntranceId = t, ControllerHolder_1.ControllerHolder
            .LordGymController.LoadLordModelByEntranceId(this.SelectedEntranceId, !0, !0), this
            .PlaySequence("Switch"))
    }
    async SelectLordEntranceByIndexAsync(e) {
        0 !== this.LordEntranceList[e] && (this.LordEntranceScrollView?.GetGenericLayout()
            ?.SelectGridProxy(e), this.SelectedEntranceId = this.LordEntranceList[e],
            await ControllerHolder_1.ControllerHolder.LordGymController.LoadLordModelByEntranceId(this
                .SelectedEntranceId, !1), this.PlaySequence("Switch"))
    }
    OnBeforeDestroy() {
        EffectSystem_1.EffectSystem.IsValid(this.EBf) && (EffectSystem_1.EffectSystem.StopEffectById(this.EBf,
                "[LordGymThird5BossSelectView.OnBeforeDestroy]", !0), this.EBf = 0),
            InstanceDungeonEntranceController_1.InstanceDungeonEntranceController.RestoreDungeonEntranceEntity()
    }
}
exports.LordGymThird5BossSelectView = LordGymThird5BossSelectView;
//# sourceMappingURL=LordGymThird5BossSelectView.js.map
