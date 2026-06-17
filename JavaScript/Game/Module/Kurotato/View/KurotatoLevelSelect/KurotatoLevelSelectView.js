"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.KurotatoLevelSelectView = exports.KurotatoLevelSelectViewData = void 0;
const UE = require("ue"),
    MultiTextLang_1 = require("../../../../../Core/Define/ConfigQuery/MultiTextLang"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiTickViewBase_1 = require("../../../../Ui/Base/UiTickViewBase"),
    PopupCaptionItem_1 = require("../../../../Ui/Common/PopupCaptionItem"),
    UiManager_1 = require("../../../../Ui/UiManager"),
    ActivityControllerHolder_1 = require("../../../Activity/ActivityControllerHolder"),
    ButtonItem_1 = require("../../../Common/Button/ButtonItem"),
    ConfirmBoxDefine_1 = require("../../../ConfirmBox/ConfirmBoxDefine"),
    LguiUtil_1 = require("../../../Util/LguiUtil"),
    GenericScrollViewNew_1 = require("../../../Util/ScrollView/GenericScrollViewNew"),
    MultiTemplateScrollView_1 = require("../../../Util/ScrollView/MultiTemplateScrollView"),
    KurotatoDefine_1 = require("../../KurotatoDefine"),
    KurotatoEndlessHistoryPanel_1 = require("./KurotatoEndlessHistoryPanel"),
    KurotatoLevelItem_1 = require("./KurotatoLevelItem"),
    KurotatoLevelTargetItem_1 = require("./KurotatoLevelTargetItem"),
    KurotatoLevelTitleItem_1 = require("./KurotatoLevelTitleItem"),
    KurotatoLevelUnlockRolePanel_1 = require("./KurotatoLevelUnlockRolePanel"),
    KurotatoPropSmallItemGrid_1 = require("./KurotatoPropSmallItemGrid");
class KurotatoLevelSelectViewData {
    constructor() {
        this.LevelMode = 1, this.LevelId = 0, this.RoleId = 0
    }
}
exports.KurotatoLevelSelectViewData = KurotatoLevelSelectViewData;
class KurotatoLevelSelectView extends UiTickViewBase_1.UiTickViewBase {
    constructor() {
        super(...arguments), this.ITp = void 0, this.CNe = void 0, this.Scg = [], this.hLt = 1, this.ATp =
            void 0, this.lqe = void 0, this.UTp = void 0, this.cNo = void 0, this.T8e = void 0, this.DTp =
            void 0, this.sR0 = void 0, this.I8a = void 0, this.Bco = (t, e) => {
                this.ITp.LevelId = t, this.ATp = this.CNe.GetKurotatoLevelData(t), this.UTp
                    .RefreshProxyDirectly(this.hLt), this.hLt = e, this.UTp.RefreshProxyDirectly(e), this.Og(),
                    this.ws0(), this.PlayOrReplaySequence("Switch")
            }, this.aui = t => this.ITp.LevelId === t, this.kTp = e => {
                var t = ConfigManager_1.ConfigManager.KurotatoConfig.GetLevelConfig(this.ITp.LevelId)
                    .UnLockedItems,
                    i = t.map(t => ({
                        CardType: 1,
                        SelectId: t,
                        IsConfigId: !0
                    }));
                UiManager_1.UiManager.OpenView("KurotatoPopupWeaponDetailView", {
                    Index: t.findIndex(t => t === e),
                    CardData: i,
                    IsOutSide: !0
                })
            }, this.aVt = () => this.ATp.IsFinished, this.rOe = () => {
                var t = new KurotatoPropSmallItemGrid_1.KurotatoPropSmallItemGrid;
                return t.SetToggleClickCallback(this.kTp), t.IsReceived = this.aVt, t
            }, this.qTp = () => new KurotatoLevelTargetItem_1.KurotatoLevelTargetItem, this.GTp = t => {
                UiManager_1.UiManager.OpenView("KurotatoPopupUnlockRoleView", t)
            }, this.OTp = () => {
                var t = {
                    TargetLevel: this.ATp.Id,
                    TargetWave: 0
                };
                UiManager_1.UiManager.OpenView("KurotatoEnemyDetailBookMainView", t)
            }, this.bs0 = () => {
                ControllerHolder_1.ControllerHolder.HelpController.OpenHelpById(KurotatoDefine_1
                    .KUROTATO_ARCHIVE_HELPID)
            }, this.AMo = () => {
                this.CloseMe()
            }, this.dpt = () => {
                var t = 3 === this.ITp.LevelMode ? KurotatoDefine_1.KUROTATO_ENDLESS_LEVEL_SELECT_HELPID :
                    KurotatoDefine_1.KUROTATO_LEVEL_SELECT_HELPID;
                ControllerHolder_1.ControllerHolder.HelpController.OpenHelpById(t)
            }, this.dxl = () => {
                var t; - 1 !== this.ATp.ArchiveWave ? ((t = new ConfirmBoxDefine_1.ConfirmBoxDataNew(493))
                        .IsEscViewTriggerCallBack = !1, t.FunctionMap.set(1, () => {
                            UiManager_1.UiManager.OpenView("KurotatoRoleSelectView", this.ITp)
                        }), t.FunctionMap.set(2, () => {
                            ControllerHolder_1.ControllerHolder.KurotatoController.RequestEnterInst(this.ITp
                                .LevelId, 0, !0)
                        }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(t)) :
                    UiManager_1.UiManager.OpenView("KurotatoRoleSelectView", this.ITp)
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIMultiTemplateScrollViewComponent],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UIText],
            [5, UE.UIText],
            [6, UE.UITexture],
            [7, UE.UIButtonComponent],
            [8, UE.UIItem],
            [9, UE.UIItem],
            [10, UE.UIText],
            [11, UE.UIScrollViewWithScrollbarComponent],
            [23, UE.UIItem],
            [12, UE.UIItem],
            [13, UE.UIScrollViewWithScrollbarComponent],
            [14, UE.UIItem],
            [15, UE.UIItem],
            [16, UE.UIItem],
            [17, UE.UIText],
            [18, UE.UIItem],
            [19, UE.UIItem],
            [20, UE.UIText],
            [21, UE.UIItem],
            [22, UE.UIText]
        ], this.BtnBindInfo = [
            [7, this.OTp]
        ]
    }
    async OnBeforeStartAsync() {
        this.ITp = this.OpenParam, 0 !== this.ITp.LevelId && (t = ConfigManager_1.ConfigManager.KurotatoConfig
                .GetLevelConfig(this.ITp.LevelId), this.ITp.LevelMode = t.LevelGroup), this.CNe =
            ActivityControllerHolder_1.ActivityControllerHolder.KurotatoActivityController.GetActivityData(),
            this.lqe = new PopupCaptionItem_1.PopupCaptionItem(this.GetItem(0)), this.lqe.SetCloseCallBack(this
                .AMo), this.lqe.SetHelpBtnActive(!0), this.lqe.SetHelpCallBack(this.dpt), await this.lqe
            .CreateCaptionStateItem(this.bs0), this.UTp = new MultiTemplateScrollView_1.MultiTemplateScrollView(
                this.GetMultiTemplateScrollViewComponent(1)), this.T8e = new GenericScrollViewNew_1
            .GenericScrollViewNew(this.GetScrollViewWithScrollbar(13), this.rOe), this.cNo =
            new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(11), this.qTp);
        var t = [];
        this.DTp = new KurotatoLevelUnlockRolePanel_1.KurotatoLevelUnlockRolePanel, this.DTp.OnRoleBtnClick =
            this.GTp, t.push(this.DTp.CreateThenShowByActorAsync(this.GetItem(12)
                .GetOwner())), this.I8a = new ButtonItem_1.ButtonItem(this.GetItem(15)), this.I8a.SetFunction(
                this.dxl), this.sR0 = new KurotatoEndlessHistoryPanel_1.KurotatoEndlessHistoryPanel, t.push(this
                .sR0.CreateThenShowByActorAsync(this.GetItem(23)
                    .GetOwner())), await Promise.all(t)
    }
    OnBeforeShow() {
        this.bTp(), this.Ecg(), this.hLt = this.FTp();
        var t = new MultiTemplateScrollView_1.MultiTemplateScrollViewRefreshContext(this.Scg),
            t = (t.ScrollToGridIndex = this.hLt, t.GridAnimName = "Start", t.PlayGridAnim = !0, this.UTp
                .RefreshByData(t), this.UTp.GetProxyByGridIndex(this.hLt)),
            t = (t && this.Bco(t.Id, this.hLt), this.ws0(), ConfigManager_1.ConfigManager.KurotatoConfig
                .GetLevelGroupConfig(this.ITp.LevelMode));
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(22), t.Name)
    }
    OnTick(t) {
        this.beu()
    }
    bTp() {
        var t = 3 === this.ITp.LevelMode;
        this.GetItem(23)
            ?.SetUIActive(t), this.GetItem(12)
            ?.SetUIActive(!t)
    }
    Ecg() {
        this.Scg = [];
        for (const r of ConfigManager_1.ConfigManager.KurotatoConfig.GetLevelGroupConfig(this.ITp.LevelMode)
                .SecondGroup) {
            var t = ConfigManager_1.ConfigManager.KurotatoConfig.GetLevelSecondGroupConfig(r),
                t = {
                    TextId: t.Name,
                    BgPath: t.TitleBg
                },
                e = new KurotatoLevelTitleItem_1.KurotatoLevelTitleItemTemplateData,
                t = (e.Data = t, this.Scg.push(e), ConfigManager_1.ConfigManager.KurotatoConfig
                    .GetLevelListBySecondGroup(r));
            for (const o of t) {
                var i = new KurotatoLevelItem_1.KurotatoLevelItemTemplateData;
                i.Data = o.Id, i.OnClickCb = this.Bco, i.IsSelected = this.aui, this.Scg.push(i)
            }
        }
    }
    FTp() {
        for (let t = 0; t < this.Scg.length; t++) {
            var e = this.Scg[t];
            if (e instanceof KurotatoLevelItem_1.KurotatoLevelItemTemplateData && e.Data === this.ITp.LevelId)
                return t
        }
        return 1
    }
    Og() {
        this.v10(), this.y10(), this.d0g(), this.S10(), this.M10(), this.NTp()
    }
    v10() {
        var t = ConfigManager_1.ConfigManager.KurotatoConfig.GetLevelConfig(this.ATp.Id);
        this.GetText(4)
            ?.SetText(this.ATp.Number), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(5), this.ATp.Name),
            this.SetTextureByPath(t.Picture, this.GetTexture(6)), this.GetItem(8)
            ?.SetUIActive(!1), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(10), t.DetailDesc, t
                .DetailDescParams)
    }
    y10() {
        var t = [];
        for (const i of ConfigManager_1.ConfigManager.KurotatoConfig.GetLevelConfig(this.ATp.Id)
                .TargetDesc) {
            var e = {
                Text: i,
                IsFinish: this.ATp.IsFinished && !this.ATp.IsEndless,
                IsEndless: this.ATp.IsEndless
            };
            t.push(e)
        }
        this.cNo?.RefreshByData(t, () => {
            this.cNo?.ScrollToTop(0)
        }, !0)
    }
    d0g() {
        var t = ConfigManager_1.ConfigManager.KurotatoConfig.GetLevelConfig(this.ATp.Id);
        this.GetItem(21)
            ?.SetUIActive(!1), 0 < t.UnLockedItems.length && (this.GetItem(21)
                ?.SetUIActive(!0), this.T8e?.RefreshByData(t.UnLockedItems, () => {
                    this.T8e?.ScrollToLeft(0)
                }, !0))
    }
    S10() {
        var t = ConfigManager_1.ConfigManager.KurotatoConfig.GetLevelConfig(this.ATp.Id)
            .UnlockCharacters[0];
        this.DTp?.SetUiActive(void 0 !== t && !this.ATp.IsEndless), t && this.DTp?.Refresh(t)
    }
    M10() {
        this.ATp.IsEndless && this.sR0?.Refresh(this.ATp)
    }
    NTp() {
        var t = this.ATp.HasArchivedData,
            t = (this.GetItem(14)
                ?.SetUIActive(this.ATp.IsUnLock), this.GetItem(19)
                ?.SetUIActive(!this.ATp.IsUnLock), this.GetItem(16)
                ?.SetUIActive(t), this.GetItem(18)
                ?.SetUIActive(!t), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(17),
                    "Kurotato_Level_Select_Progress", this.ATp.ArchiveWave, this.ATp.TotalWave), t ?
                "Kurotato_Level_Select_Continue" : "Kurotato_Level_Select_Start");
        this.I8a?.SetLocalTextNew(t)
    }
    beu() {
        var t;
        this.ATp && !this.ATp.IsUnLock && (this.ATp.IsReachUnlockTime() ? (t = ConfigManager_1.ConfigManager
            .KurotatoConfig.GetLevelConfig(this.ATp.PreId), t = ConfigManager_1.ConfigManager.TextConfig
            .GetMultiTextByKey(t.Name), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(20),
                "Kurotato_Level_Select_UnlockTip", t)) : (t = MultiTextLang_1.configMultiTextLang
            .GetLocalTextNew("Kurotato_Level_Select_UnlockTip2"), t = ModelManager_1.ModelManager
            .ActivityModel.GetRemainTimeText(this.ATp.UnlockTime, t), this.GetText(20)
            ?.SetText(t)))
    }
    ws0() {
        var t = this.ATp?.HasArchivedData ?? !1;
        this.lqe?.SetCaptionStateActive(!0), this.lqe?.SetCaptionStateTip(t ? "Kurotato_Has_Archive" :
            "Kurotato_Can_Archive"), this.lqe?.SetCaptionChangeColor(t)
    }
}
exports.KurotatoLevelSelectView = KurotatoLevelSelectView;
//# sourceMappingURL=KurotatoLevelSelectView.js.map
