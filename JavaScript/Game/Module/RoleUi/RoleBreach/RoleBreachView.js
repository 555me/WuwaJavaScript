"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RoleBreachView = void 0;
const UE = require("ue"),
    AudioSystem_1 = require("../../../../Core/Audio/AudioSystem"),
    Log_1 = require("../../../../Core/Common/Log"),
    CommonParamById_1 = require("../../../../Core/Define/ConfigCommon/CommonParamById"),
    TimerSystem_1 = require("../../../../Core/Timer/TimerSystem"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    LevelGeneralCommons_1 = require("../../../LevelGamePlay/LevelGeneralCommons"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiViewBase_1 = require("../../../Ui/Base/UiViewBase"),
    PopupCaptionItem_1 = require("../../../Ui/Common/PopupCaptionItem"),
    UiInteractLogReport_1 = require("../../../Ui/LogReport/UiInteractLogReport"),
    UiManager_1 = require("../../../Ui/UiManager"),
    AttributeItem_1 = require("../../Common/AttributeItem"),
    ConfirmBoxDefine_1 = require("../../ConfirmBox/ConfirmBoxDefine"),
    ItemDefines_1 = require("../../Item/Data/ItemDefines"),
    UiRoleUtils_1 = require("../../UiComponent/UiRoleUtils"),
    GenericLayout_1 = require("../../Util/Layout/GenericLayout"),
    LguiUtil_1 = require("../../Util/LguiUtil"),
    RoleController_1 = require("../RoleController"),
    StarItem_1 = require("../View/StarItem"),
    RoleViewViewModel_1 = require("../View/ViewData/RoleViewViewModel"),
    CostItemGridComponent_1 = require("./CostItemGridComponent"),
    RoleBreachSuccessViewData_1 = require("./RoleBreachSuccessViewData");
class RoleBreachView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.dFe = 0, this.AttributeLayout = void 0, this.StarLayout = void 0, this.lqe =
            void 0, this.b1o = void 0, this.q1o = void 0, this.yil = void 0, this.Rif = void 0, this
            .CloseClick = () => {
                UiInteractLogReport_1.UiInteractLogReport.ReportSpaceKeyInteract(3), UiManager_1.UiManager
                    .CloseView("RoleLevelUpView"), this.CloseMe()
            }, this.LevelUpClick = () => {
                var e, t = () => {
                    var e = ModelManager_1.ModelManager.RoleModel.GetRoleInstanceById(this.dFe);
                    RoleController_1.RoleController.SendPbOverRoleRequest(e.GetRoleId())
                };
                0 === this.q1o || 1 === this.q1o ? (e = {
                    SelectedItemList: this.Rgm(),
                    ClickConfirm: t,
                    BelongView: "RoleBreachView"
                }, UiManager_1.UiManager.OpenView("SynthesisTipsInfoView", e, (e, t) => {
                    e && this.AddChildViewById(t)
                })) : t()
            }, this.LevelUpLockTipClick = () => {
                var e = new ConfirmBoxDefine_1.ConfirmBoxDataNew(175);
                const t = ModelManager_1.ModelManager.QuestNewModel.GetCurWorldLevelBreakQuest();
                t < 0 ? e.InteractionMap.set(1, !1) : (e.FunctionMap.set(2, () => {
                        UiManager_1.UiManager.OpenView("QuestView", t)
                    }), e.InteractionMap.set(1, !0)), ControllerHolder_1.ControllerHolder.ConfirmBoxController
                    .ShowConfirmBoxNew(e)
            }, this.G1o = () => new AttributeItem_1.AttributeItem, this.vke = () => {
                return new StarItem_1.StarItem
            }, this.oIm = () => {
                var e;
                ModelManager_1.ModelManager.RoleModel.GetRoleInstanceById(this.dFe)
                    .GetLevelData()
                    .GetRoleIsMaxLevel() ? (this.CloseMe(), UiManager_1.UiManager.CloseView(
                        "RoleBreachSuccessView")) : ((e = new RoleViewViewModel_1.RoleViewViewModel(this.dFe, !
                            1))
                        .FadeInCurveId = this.yil.FadeInCurveId, e.NeedHideOnViewPlayingCloseSequence = this.yil
                        .NeedHideOnViewPlayingCloseSequence, this.yil.NeedHideOnViewPlayingCloseSequence = !1,
                        this.CloseMe(), RoleController_1.RoleController.CloseAndOpenRoleViewByViewModel(
                            "RoleBreachSuccessView", "RoleLevelUpView", e))
            }, this.N1o = (e, t) => {
                this.GetItem(3)
                    .SetUIActive(!1), this.b1o.GetRootItem()
                    .SetUIActive(!1), this.lqe.GetRootItem()
                    .SetUIActive(!1), UiRoleUtils_1.UiRoleUtils.PlayRoleBreachFinishEffect(this.yil
                        .TsUiSceneRoleActor);
                var i = ConfigManager_1.ConfigManager.RoleConfig.GetRoleBreachSuccessDelayTime();
                TimerSystem_1.GameplayTimerSystem.Delay(() => {
                    RoleController_1.RoleController.PlayRoleMontage(3), this.O1o()
                }, i);
                i = (ModelManager_1.ModelManager.RoleModel?.GetRoleDataById(e))
                    ?.GetRoleSkinId();
                i ? (t = ConfigManager_1.ConfigManager.AudioConfig?.GetRoleConfig(i)
                    ?.BreakUpEventList[t]) && (AudioSystem_1.AudioSystem.PostEvent(t), Log_1.Log
                .CheckDebug()) && Log_1.Log.Debug("Audio", 42, "[Game.RoleBreachView] PostEvent", ["Event",
                    t
                ], ["skinId", i]) : Log_1.Log.CheckError() && Log_1.Log.Error("Audio", 42,
                    "[Game.RoleBreachView] 没有皮肤ID", ["roleId", e])
            }, this.qdi = () => {
                this.FTt()
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UIItem],
            [2, UE.UITexture],
            [3, UE.UIItem],
            [4, UE.UIText],
            [5, UE.UIHorizontalLayout],
            [6, UE.UIVerticalLayout],
            [7, UE.UIItem],
            [8, UE.UIItem]
        ]
    }
    async OnBeforeStartAsync() {
        var e = this.OpenParam;
        e ? (this.yil = e, this.dFe = this.yil.RoleId, this.StarLayout = new GenericLayout_1.GenericLayout(this
                .GetHorizontalLayout(5), this.vke), this.lqe = new PopupCaptionItem_1.PopupCaptionItem(this
                .GetItem(7)), await this.lqe.SetCurrencyItemList([ItemDefines_1.EItemId.Gold]), this.lqe
            .SetCloseCallBack(this.CloseClick), this.b1o = new CostItemGridComponent_1
            .CostItemGridComponent(this.GetItem(8), this.LevelUpClick, this.LevelUpLockTipClick, this.Info
                ?.Name), this.b1o.SetMaxItemActive(!1), this.b1o.SetButtonItemLocalText("RoleBreakup"), this
            .AttributeLayout = new GenericLayout_1.GenericLayout(this.GetVerticalLayout(6), this.G1o),
            await this.yil.InitRoleActor()) : Log_1.Log.CheckError() && Log_1.Log.Error("Role", 88,
            "进入突破界面未传参")
    }
    wgm() {
        var e;
        2 === this.q1o ? (this.b1o.SetButtonItemLocalText("RoleBreakup"), this.b1o?.SetButtonItemInteractive(!
            0)) : 0 !== this.q1o && 1 !== this.q1o || ((e = ModelManager_1.ModelManager.ComposePopupModel
            .CheckOpenResult(this.Rgm())) ? this.b1o.SetButtonItemLocalTextNew(
            "AutoSynthesis_MaterialReplenishBtn_Text") : this.b1o.SetButtonItemLocalTextNew(
            "AutoSynthesis_MaterialMissingBtn_Text"), this.b1o?.SetButtonItemInteractive(e))
    }
    OnBeforeShow() {
        this.FTt()
    }
    async OnPlayingStartSequenceAsync() {
        return this.yil?.NeedShowOnViewPlayingStartSequence && this.yil.ShowActor(), Promise.resolve()
    }
    async OnPlayingCloseSequenceAsync() {
        return this.yil?.NeedHideOnViewPlayingCloseSequence && this.yil.HideActor(), Promise.resolve()
    }
    OnHandleLoadScene() {
        this.yil.HandleLoadScene(() => {
            RoleController_1.RoleController.PlayRoleMontage(3, !1, !0)
        })
    }
    OnHandleReleaseScene() {
        this.yil.HandleReleaseScene()
    }
    Rgm() {
        return this.Rif ?? []
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.RoleBreakUp, this.N1o), EventSystem_1.EventSystem
            .Add(EventDefine_1.EEventName.OnCommonItemCountAnyChange, this.qdi)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.RoleBreakUp, this.N1o), EventSystem_1
            .EventSystem.Remove(EventDefine_1.EEventName.OnCommonItemCountAnyChange, this.qdi)
    }
    FTt() {
        var e = ModelManager_1.ModelManager.RoleModel.GetRoleInstanceById(this.dFe)
            .GetLevelData(),
            t = e.GetBreachLevel(),
            i = (LguiUtil_1.LguiUtil.SetLocalText(this.GetText(4), "RoleBreakUpLevel", t + 1), e
                .GetBreachConfig(t + 1));
        this.GetText(0)
            .SetText(i.MaxLevel.toString());
        let r = 0;
        var o = [],
            s = i.BreachConsume;
        if (s)
            for (var [n, a] of s) n === ItemDefines_1.EItemId.Gold ? r = a : (n = {
                ItemId: n,
                IncId: 0,
                SelectedCount: ModelManager_1.ModelManager.InventoryModel.GetItemCountByConfigId(n),
                Count: a
            }, o.push(n));
        this.Rif = o.map(e => ({
                ...e
            })), 0 < r && this.Rif.push({
                ItemId: ItemDefines_1.EItemId.Gold,
                IncId: 0,
                Count: r,
                SelectedCount: ModelManager_1.ModelManager.InventoryModel.GetItemCountByConfigId(
                    ItemDefines_1.EItemId.Gold)
            }), this.q1o = ModelManager_1.ModelManager.RoleModel.GetRoleBreachState(this.dFe), 4 === this.q1o ?
            (s = LevelGeneralCommons_1.LevelGeneralCommons.GetConditionGroupHintText(i.ConditionId), this.b1o
                .SetButtonItemActive(!1), this.b1o.SetLockItemActive(!0), this.b1o.SetLockLocalText(s)) : (this
                .b1o.SetButtonItemActive(!0), this.b1o.SetLockItemActive(!1)), this.b1o.Update(o, ItemDefines_1
                .EItemId.Gold, r), this.jxt(t, e.GetMaxBreachLevel()), this.k1o(), this.wgm()
    }
    k1o() {
        var e = CommonParamById_1.configCommonParamById.GetIntArrayConfig("RoleAttributeDisplay3"),
            t = ModelManager_1.ModelManager.RoleModel.GetRoleInstanceById(this.dFe)
            .GetLevelData(),
            i = t.GetLevel(),
            r = t.GetBreachLevel(),
            o = t.GetMaxBreachLevel(),
            s = [];
        for (const h of e) {
            var n = ModelManager_1.ModelManager.RoleModel.GetAttributeByLevel(this.dFe, h, i, r);
            let e = 0;
            r < o && 0 < (a = ModelManager_1.ModelManager.RoleModel.GetAddAttrLevelUp(this.dFe, i, r, i, r + 1,
                h)) && (e = n + a);
            var a = {
                Id: h,
                IsRatio: !1,
                CurValue: n,
                BgActive: !1,
                ShowNext: e > n,
                NextValue: e,
                UseAnotherName: !0
            };
            s.push(a)
        }
        this.AttributeLayout.RefreshByData(s)
    }
    jxt(t, i) {
        var r = new Array(i);
        for (let e = 0; e < i; ++e) {
            var o = {
                StarOnActive: e < t,
                StarOffActive: e > t,
                StarNextActive: e === t,
                StarLoopActive: e === t,
                PlayLoopSequence: e === t,
                PlayActivateSequence: !1
            };
            r[e] = o
        }
        this.StarLayout.RefreshByData(r)
    }
    O1o() {
        var e = new RoleBreachSuccessViewData_1.RoleBreachSuccessViewData(this.dFe, this.oIm);
        UiManager_1.UiManager.OpenView("RoleBreachSuccessView", e)
    }
}
exports.RoleBreachView = RoleBreachView;
//# sourceMappingURL=RoleBreachView.js.map
