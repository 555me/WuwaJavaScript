"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LordGymThirdBossSelectView = void 0;
const UE = require("ue"),
    CustomPromise_1 = require("../../../../Core/Common/CustomPromise"),
    LordGymEntranceById_1 = require("../../../../Core/Define/ConfigQuery/LordGymEntranceById"),
    StringUtils_1 = require("../../../../Core/Utils/StringUtils"),
    EffectSystem_1 = require("../../../Effect/EffectSystem"),
    GlobalData_1 = require("../../../GlobalData"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiManager_1 = require("../../../Ui/UiManager"),
    ConfirmBoxDefine_1 = require("../../ConfirmBox/ConfirmBoxDefine"),
    InstanceDungeonEntranceController_1 = require("../../InstanceDungeon/InstanceDungeonEntranceController"),
    PayShopDefine_1 = require("../../PayShop/PayShopDefine"),
    UiSceneManager_1 = require("../../UiComponent/UiSceneManager"),
    LordGymDefine_1 = require("../LordGymDefine"),
    LordGymLordEntranceSelectView_1 = require("./LordGymLordEntranceSelectView"),
    LordGymThirdBossItem_1 = require("./LordGymThirdBossItem");
class LordGymThirdBossSelectView extends LordGymLordEntranceSelectView_1.LordGymLordEntranceSelectView {
    constructor() {
        super(...arguments), this.Jzf = !1, this.ShopTextId = "BossChanllengeShop", this.ConfirmTextId =
            "BossChanllengeStart", this.ShopTabIndex = PayShopDefine_1.LORD_GYM_THIRD_TAB_INDEX, this.c1o =
            new UE.TransformDouble(new UE.Rotator(0, 0, 0), new UE.VectorDouble(0, 0, 0), new UE.VectorDouble(1,
                1, 1)), this.EBf = 0, this.I5t = () => {
                var e;
                ControllerHolder_1.ControllerHolder.LordGymController.IsInLordGymDungeon() ? ((e =
                        new ConfirmBoxDefine_1.ConfirmBoxDataNew(401))
                    .FunctionMap.set(2, () => {
                        ControllerHolder_1.ControllerHolder.InstanceDungeonEntranceController
                            .LeaveInstanceDungeon()
                            .finally(() => {
                                this.CloseMe()
                            })
                    }), e.IsEscViewTriggerCallBack = !1, ControllerHolder_1.ControllerHolder
                    .ConfirmBoxController.ShowConfirmBoxNew(e)) : this.CloseMe()
            }
    }
    OnRegisterComponent() {
        super.OnRegisterComponent(), this.ComponentRegisterInfos.push([6, UE.UIItem]), this
            .ComponentRegisterInfos.push([7, UE.UISprite]), this.ComponentRegisterInfos.push([8, UE
                .UIVerticalLayout
            ])
    }
    OpenSelectView() {
        ModelManager_1.ModelManager.LordGymModel.EntranceEntityId = this.SelectedEntranceId;
        var e = {
                LordEntranceSetId: this.EntranceSetId,
                LordEntranceId: this.SelectedEntranceId,
                IsPlaySpecialSequence: !1
            },
            t = ModelManager_1.ModelManager.LordGymModel.GetLordGymThirdBossSequenceActor();
        t && t.SequencePlayer?.Play(), UiManager_1.UiManager.OpenView("LordGymThirdDifficultySelectView", e,
        () => {
                UiManager_1.UiManager.CloseView("LordGymThirdBossSelectView")
            })
    }
    OnStart() {
        this.LordEntranceList && 7 < this.LordEntranceList.length && (this.GetVerticalLayout(8)
                .SetAlign(0), this.GetVerticalLayout(8)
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
        e && await ModelManager_1.ModelManager.LordGymModel.EnterLordGymThirdBossScene(!0)
    }
    async OnHandlePreReleaseSceneAsync(e) {
        return e && (ModelManager_1.ModelManager.LordGymModel.ExitLordGymThirdBossScene(), ModelManager_1
            .ModelManager.LordGymModel.DestroyLordGymThirdBossSequenceActor()), Promise.resolve()
    }
    OnHandleReleaseScene() {
        UiSceneManager_1.UiSceneManager.DestroyLordSkeletalHandle(), EffectSystem_1.EffectSystem.IsValid(this
            .EBf) && (EffectSystem_1.EffectSystem.StopEffectById(this.EBf,
            "[LordGymThirdBossSelectView.OnBeforeDestroy]", !0), this.EBf = 0)
    }
    SelectLordEntranceByIndex(e) {
        var t = this.LordEntranceList[e];
        0 !== t && (this.LordEntranceScrollView?.GetGenericLayout()
            ?.SelectGridProxy(e), this.SelectedEntranceId = t, ControllerHolder_1.ControllerHolder
            .LordGymController.LoadLordModelByEntranceId(this.SelectedEntranceId, !0, !0), t = (e + 1)
            .toString(), this.SetSpriteByPath(StringUtils_1.StringUtils.Format(LordGymDefine_1
                .LORD_GYM_BOSS_SPRITE_PATH, t, t), this.GetSprite(7), !0), this.PlaySequence("Switch"))
    }
    async SelectLordEntranceByIndexAsync(e) {
        0 !== this.LordEntranceList[e] && (this.LordEntranceScrollView?.GetGenericLayout()
            ?.SelectGridProxy(e), this.SelectedEntranceId = this.LordEntranceList[e],
            await ControllerHolder_1.ControllerHolder.LordGymController.LoadLordModelByEntranceId(this
                .SelectedEntranceId, !1), e = (e + 1)
            .toString(), this.SetSpriteByPath(StringUtils_1.StringUtils.Format(LordGymDefine_1
                .LORD_GYM_BOSS_SPRITE_PATH, e, e), this.GetSprite(7), !0), this.PlaySequence("Switch"))
    }
    OnBeforeDestroy() {
        EffectSystem_1.EffectSystem.IsValid(this.EBf) && (EffectSystem_1.EffectSystem.StopEffectById(this.EBf,
                "[LordGymThirdBossSelectView.OnBeforeDestroy]", !0), this.EBf = 0),
            InstanceDungeonEntranceController_1.InstanceDungeonEntranceController.RestoreDungeonEntranceEntity()
    }
}
exports.LordGymThirdBossSelectView = LordGymThirdBossSelectView;
//# sourceMappingURL=LordGymThirdBossSelectView.js.map
