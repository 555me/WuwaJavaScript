"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.KingShipMainView = void 0;
const puerts_1 = require("puerts"),
    UE = require("ue"),
    AudioSystem_1 = require("../../../Core/Audio/AudioSystem"),
    Info_1 = require("../../../Core/Common/Info"),
    Log_1 = require("../../../Core/Common/Log"),
    Queue_1 = require("../../../Core/Container/Queue"),
    CommonParamById_1 = require("../../../Core/Define/ConfigCommon/CommonParamById"),
    MultiTextLang_1 = require("../../../Core/Define/ConfigQuery/MultiTextLang"),
    Protocol_1 = require("../../../Core/Define/Net/Protocol"),
    Vector2D_1 = require("../../../Core/Utils/Math/Vector2D"),
    StringUtils_1 = require("../../../Core/Utils/StringUtils"),
    IAction_1 = require("../../../UniverseEditor/Interface/IAction"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    PublicUtil_1 = require("../../Common/PublicUtil"),
    Global_1 = require("../../Global"),
    InputSettings_1 = require("../../InputSettings/InputSettings"),
    ConfigManager_1 = require("../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    UiTickViewBase_1 = require("../../Ui/Base/UiTickViewBase"),
    PopupCaptionItem_1 = require("../../Ui/Common/PopupCaptionItem"),
    InputDistributeController_1 = require("../../Ui/InputDistribute/InputDistributeController"),
    InputMappingsDefine_1 = require("../../Ui/InputDistribute/InputMappingsDefine"),
    TouchFingerManager_1 = require("../../Ui/TouchFinger/TouchFingerManager"),
    UiManager_1 = require("../../Ui/UiManager"),
    LevelSequencePlayer_1 = require("../Common/LevelSequencePlayer"),
    ConfirmBoxDefine_1 = require("../ConfirmBox/ConfirmBoxDefine"),
    DynamicMaskButton_1 = require("../DynamicMask/DynamicMaskButton"),
    GeneralLogicTreeController_1 = require("../GeneralLogicTree/GeneralLogicTreeController"),
    TsInteractionUtils_1 = require("../Interaction/TsInteractionUtils"),
    LogReportDefine_1 = require("../LogReport/LogReportDefine"),
    LguiUtil_1 = require("../Util/LguiUtil"),
    KingShipAttributeItem_1 = require("./KingShipAttributeItem"),
    KingShipBuffItem_1 = require("./KingShipBuffItem"),
    KingShipCardItem_1 = require("./KingShipCardItem"),
    KingShipUtil_1 = require("./KingShipUtil"),
    PERCENT_CHANGE = .01,
    DEFAULT_NAVIGATION_GROU_NAME = "Group1",
    FIRTS_REIGNS_ID = 700001,
    SKIP_SHOW_TALK_ID = 14;
class KingShipMainView extends UiTickViewBase_1.UiTickViewBase {
    constructor() {
        super(...arguments), this.Ubu = 0, this.lqe = void 0, this.eVi = void 0, this.mMu = !1, this.fMu = !1,
            this.gMu = !1, this.CMu = !1, this.pMu = 0, this.vMu = 0, this.yMu = 0, this.SMu = 0, this.MMu = 0,
            this.BFu = !1, this.Hod = !0, this.kFu = 0, this.uCa = void 0, this.B9e = void 0, this.Yal = [],
            this.EMu = [], this.IMu = new Map, this.TMu = [], this.bMu = [], this.Dbu = new Map, this.oku = [],
            this.lLt = void 0, this.DWu = 0, this.q$c = void 0, this.G$c = void 0, this.F$c = void 0, this._zc =
            void 0, this.n0d = !1, this.ZXc = !1, this.x8i = void 0, this.B8i = i => {
                var t;
                1 < TouchFingerManager_1.TouchFingerManager.GetTouchFingerCount() || InputSettings_1
                    .InputSettings.IsInputKeyDown("RightMouseButton") || !this.OFu() ? this.x8i = void 0 : (this
                        .eVi.ClearTargetRotation(), t = this.x8i, this.x8i = i.GetLocalPointInPlane(), t && 0 !=
                        (i = this.x8i.X - t.X) && this.eVi.SetCardItemInputPitch(i))
            }, this.b8i = i => {
                this.OFu() && (this.eVi?.RightEnd ? this.wMu() : this.eVi?.LeftEnd && this.LMu(), this.x8i =
                    void 0)
            }, this.DXe = (0, puerts_1.$ref)(0), this.RXe = (0, puerts_1.$ref)(0), this.AMu = new Vector2D_1
            .Vector2D, this.PMu = (i, t) => {
                this.OFu() && 0 !== t && (this.eVi?.RightEnd ? this.wMu() : this.eVi?.LeftEnd && this.LMu())
            }, this.xMu = (i, t) => {
                this.OFu() && (1 === t ? (this.fMu = !1, this.mMu || this.eVi?.ClearCardItemRotation()) : 0 ===
                    t && (this.fMu = !0, this.eVi.ClearTargetRotation(), this.gMu = !1))
            }, this.UMu = (i, t) => {
                this.OFu() && (1 === t ? (this.mMu = !1, this.fMu || this.eVi?.ClearCardItemRotation()) : 0 ===
                    t && (this.mMu = !0, this.eVi.ClearTargetRotation(), this.gMu = !1))
            }, this.ChoseCardOptionAfterSeqence = i => {
                if (!this.CMu && !this.Bbu) {
                    var t = this.FMu(this.vMu);
                    if (t) {
                        i = i ? t.Options[1] : t.Options[0];
                        if (0 < (i.Actions?.length ?? 0))
                            for (const e of i.Actions)
                                if (!this.qMu(e)) return;
                        this.yMu ? (this.vMu = this.yMu, this.yMu = 0) : this.vMu = this.$Mu(), this.CMu || this
                            .Og()
                    }
                }
            }, this.Bbu = void 0, this.eYc = new Queue_1.Queue, this.aRo = () => {
                !Info_1.Info.IsInTouch() && this.OFu() && (this.eVi?.RightEnd ? this.wMu() : this.eVi
                    ?.LeftEnd && this.LMu())
            }, this.$Ht = () => {
                var i;
                Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 5, "王权玩法-剧情梗概", ["text", this.uCa]), this
                    .uCa && (this.BFu = !0, this.eVi?.PlayReSetSequence(), i = {
                        Text: this.uCa,
                        ConfirmFunc: () => {
                            if (GeneralLogicTreeController_1.GeneralLogicTreeController
                                .RequestFinishUiGameplay(Protocol_1.Aki.Protocol.h3s.Proto_Reigns, this
                                    .Ubu.toString()), this.DWu) {
                                const t = KingShipUtil_1.KingShipUtil.GetKingShipOpenData(this.DWu);
                                ControllerHolder_1.ControllerHolder.BlackScreenController
                                    .AddBlackScreen("None", "KingShip-Skip"), this.CloseMe(() => {
                                        ControllerHolder_1.ControllerHolder.BlackScreenController
                                            .RemoveBlackScreen("None", "KingShip-Skip"), UiManager_1
                                            .UiManager.OpenView("KingShipLoadingView", t)
                                    })
                            } else this.CloseMe();
                            this.BFu = !1;
                            var i = new LogReportDefine_1.KingShipLogEvent;
                            i.i_step_id = this.Ubu, ControllerHolder_1.ControllerHolder
                                .LogReportController.LogReport(i)
                        },
                        CancelFunc: () => {
                            UiManager_1.UiManager.IsViewOpen("SummaryPopView") && UiManager_1.UiManager
                                .CloseView("SummaryPopView"), this.BFu = !1
                        }
                    }, UiManager_1.UiManager.OpenView("SummaryPopView", i))
            }, this.HightLightInAttribute = i => {
                var t = this.FMu(this.vMu);
                if (t && !this.Bbu) {
                    t = i ? t.Options[1] : t.Options[0];
                    if (0 < (t.Actions?.length ?? 0))
                        for (const e of t.Actions) this.nku(e);
                    this.GetItem(24)
                        .SetUIActive(i), this.GetItem(23)
                        .SetUIActive(!i)
                }
            }, this.OnPositionMaxClaer = () => {
                for (var [, i] of this.IMu) i.SetAttributeItem(!1);
                this.GetItem(24)
                    ?.SetUIActive(!1), this.GetItem(23)
                    ?.SetUIActive(!1)
            }, this.XTt = () => {
                for (const i of this.Yal) i.CloseTipsItem();
                for (const t of this.EMu) t.CloseTipsItem()
            }, this.qFu = i => {
                this.lLt?.SetUiActive(i), (this.BFu = i) && this.eVi?.PlayReSetSequence()
            }, this.XBo = () => {
                this.fMu = !1, this.mMu = !1
            }, this.YHt = i => {
                "HelpView" === i && (this.BFu = !0, this.eVi?.PlayReSetSequence())
            }, this.$Oe = i => {
                "HelpView" === i && (this.BFu = !1)
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIText],
            [2, UE.UIText],
            [3, UE.UIText],
            [28, UE.UIText],
            [4, UE.UISprite],
            [27, UE.UISprite],
            [5, UE.UIItem],
            [6, UE.UIItem],
            [7, UE.UIItem],
            [8, UE.UIItem],
            [9, UE.UIItem],
            [10, UE.UIItem],
            [11, UE.UIItem],
            [12, UE.UIItem],
            [13, UE.UIItem],
            [14, UE.UIDraggableComponent],
            [15, UE.UIText],
            [16, UE.UIItem],
            [17, UE.UIText],
            [18, UE.UIText],
            [20, UE.UIButtonComponent],
            [19, UE.UITexture],
            [21, UE.UIItem],
            [22, UE.UIButtonComponent],
            [23, UE.UIItem],
            [24, UE.UIItem],
            [25, UE.UIItem],
            [26, UE.UITexture]
        ], this.BtnBindInfo = [
            [22, this.aRo],
            [20, this.$Ht]
        ]
    }
    async OnBeforeStartAsync() {
        this.lqe = new PopupCaptionItem_1.PopupCaptionItem, await this.lqe.CreateThenShowByActorAsync(this
                .GetItem(0)
                .GetOwner()), this.lqe.SetCloseCallBack(() => {
                var i = new ConfirmBoxDefine_1.ConfirmBoxDataNew(353);
                i.FunctionMap.set(1, () => {
                        this.BFu = !1
                    }), i.FunctionMap.set(2, () => {
                        this.CloseMe()
                    }), this.BFu = !0, this.eVi?.PlayReSetSequence(), ControllerHolder_1.ControllerHolder
                    .ConfirmBoxController.ShowConfirmBoxNew(i)
            }), this.eVi = new KingShipCardItem_1.KingShipCardItem, await this.eVi.CreateThenShowByActorAsync(
                this.GetItem(10)
                .GetOwner()), this.eVi.OnClearPostionMax = this.OnPositionMaxClaer, this.eVi
            .OnPostionMaxCallBack = this.HightLightInAttribute, this.eVi.OnCallBackDropSequence = this
            .ChoseCardOptionAfterSeqence, this.eVi.ContentItem = this.GetText(15);
        var i = new KingShipAttributeItem_1.KingShipAttributeItem,
            t = new KingShipAttributeItem_1.KingShipAttributeItem,
            e = new KingShipAttributeItem_1.KingShipAttributeItem,
            s = new KingShipAttributeItem_1.KingShipAttributeItem,
            i = (await Promise.all([i.CreateThenShowByActorAsync(this.GetItem(6)
                    .GetOwner()), t.CreateThenShowByActorAsync(this.GetItem(7)
                    .GetOwner()), e.CreateThenShowByActorAsync(this.GetItem(8)
                    .GetOwner()), s.CreateThenShowByActorAsync(this.GetItem(9)
                    .GetOwner())]), this.EMu.push(i), this.EMu.push(t), this.EMu.push(e), this.EMu.push(s),
                new KingShipBuffItem_1.KingShipBuffItem),
            t = new KingShipBuffItem_1.KingShipBuffItem,
            e = new KingShipBuffItem_1.KingShipBuffItem;
        await Promise.all([i.CreateThenShowByActorAsync(this.GetItem(11)
                .GetOwner()), t.CreateThenShowByActorAsync(this.GetItem(12)
                .GetOwner()), e.CreateThenShowByActorAsync(this.GetItem(13)
                .GetOwner())]), i.OnClickTipsCallBack = this.qFu, t.OnClickTipsCallBack = this.qFu, e
            .OnClickTipsCallBack = this.qFu, this.Yal.push(i), this.Yal.push(t), this.Yal.push(e), this.lLt =
            new DynamicMaskButton_1.DynamicMaskButton, this.lLt.SetButtonFunction(this.XTt), await this.lLt
            .Init(), this.lLt.GetRootItem()
            .SetAsFirstHierarchy(), this.G$c = new LevelSequencePlayer_1.LevelSequencePlayer(this.GetItem(21)),
            this.G$c.BindSequenceCloseEvent(i => {
                "GuideIn" === i && this.G$c?.PlayLevelSequenceByName("Loop"), "GuideOut" === i && this
                    .GetItem(21)
                    .SetUIActive(!1)
            }), this.F$c = new LevelSequencePlayer_1.LevelSequencePlayer(this.GetItem(16)), this.F$c
            .BindSequenceCloseEvent(i => {
                "Achievement" === i && (this.kFu--, this.GetItem(16)
                    .SetUIActive(!1))
            }), this.q$c = new LevelSequencePlayer_1.LevelSequencePlayer(this.GetItem(25)), this._zc =
            new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem), this.UiViewSequence
            ?.AddSequenceFinishEvent("Start", () => {
                this.Hod = !1
            })
    }
    OnStart() {
        var i = this.OpenParam,
            t = (this.Ubu = i.ReignsId, this.DWu = i.NextReignsId, PublicUtil_1.PublicUtil.GetConfigTextByKey(
                "Reigns_" + this.Ubu + "_TargetText")),
            t = (this.GetText(2)
                .SetText(t), this.BMu(i.FlowId), this.kMu(i.BaseAttribute), this.FZc(), this.TMu.push(...i
                    .EndingList), this.OMu(), this.xDo(), this.MMu = CommonParamById_1.configCommonParamById
                .GetFloatConfig("KingShipStaticCardMoveSpeed") ?? 0, PublicUtil_1.PublicUtil.GetConfigTextByKey(
                    "Reigns_" + this.Ubu + "_TitleText"));
        this.lqe.SetTitle(t), this.SMu = i.UseReducePercent ? i.PropertyDownReducePercent : 0, this.GetItem(16)
            .SetUIActive(!1), this._zc?.BindSequenceCloseEvent(i => {
                "TextOut" === i && this.GetText(15)
                    .SetUIActive(!1)
            }), this.B9e || this.GetText(1)
            .SetUIActive(!1), this.GetDraggable(14)
            .RootUIComp.SetUIActive(Info_1.Info.IsInTouch())
    }
    OnBeforeShow() {
        this.fMu = !1, this.mMu = !1, this.eVi?.ClearCardItemRotation(), this.Og()
    }
    OnBeforeDestroy() {
        this.G$c?.Clear(), this.G$c = void 0, this.q$c?.Clear(), this.q$c = void 0, this.F$c?.Clear(), this
            .F$c = void 0, this._zc?.Clear(), this._zc = void 0, this.lLt?.Destroy()
    }
    BMu(i) {
        for (const h of ConfigManager_1.ConfigManager.FlowConfig.GetFlowStateActions(i[0], Number(i[1]), Number(
                i[2])))
            if ("ShowTalk" === h.Name) {
                var t, e = h.Params;
                StringUtils_1.StringUtils.IsEmpty(this.uCa) && !StringUtils_1.StringUtils.IsEmpty(e.TalkOutline
                    ?.TidOutline) && (t = PublicUtil_1.PublicUtil.GetFlowConfigLocalText(e.TalkOutline
                        .TidOutline), this.uCa = ModelManager_1.ModelManager.PlotModel.PlotTextReplacer
                    .Replace(t));
                for (const r of e.TalkItems) {
                    this.pMu || (this.pMu = r.Id);
                    var s = {
                        Id: r.Id,
                        Options: r.Options,
                        Tid: r.TidTalk ?? "",
                        WhoId: r.WhoId ?? 0,
                        BackGroundConfig: r.BackgroundConfig?.ImageAsset ?? ""
                    };
                    this.bMu.push(s);
                    for (const n of r.Actions ?? []) this.qMu(n)
                }
            } this.yMu ? (this.vMu = this.yMu, this.yMu = 0) : this.vMu = this.pMu, this.GetButton(20)
            .RootUIComp.SetUIActive(!StringUtils_1.StringUtils.IsEmpty(this.uCa) && this.Ubu !==
                FIRTS_REIGNS_ID)
    }
    kMu(i) {
        let t = 0;
        this.oku = [];
        for (const s of i) {
            this.oku.push(s.AttributeId);
            var e = this.EMu[t++];
            e.RefreshItem(s, this.qFu), this.IMu.set(s.AttributeId, e), e.SetIsShow(s.IsDefaultEnable)
        }
        for (const h of this.EMu) h.HaveRefresh || h.SetIsShow(!1)
    }
    OMu() {
        for (const s of this.TMu)
            if (s.IsSuccess) {
                var i = s.Conditions.Conditions[0],
                    t = ConfigManager_1.ConfigManager.KingShipConfig.GetKingShipAttribute(i.PropertyId),
                    e = MultiTextLang_1.configMultiTextLang.GetLocalTextNew(t.Name);
                LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(3), "KingShipAttributeEnough", e, i.Target),
                    this.SetSpriteByPath(t.Icon, this.GetSprite(4), !1), 1 < s.Conditions.Conditions.length ? (
                        e = s.Conditions.Conditions[1], i = ConfigManager_1.ConfigManager.KingShipConfig
                        .GetKingShipAttribute(e.PropertyId), t = MultiTextLang_1.configMultiTextLang
                        .GetLocalTextNew(i.Name), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(28),
                            "KingShipAttributeEnough", t, e.Target), this.SetSpriteByPath(i.Icon, this
                            .GetSprite(27), !1)) : (this.GetSprite(27)
                        .SetUIActive(!1), this.GetText(28)
                        .SetUIActive(!1));
                break
            } this.GetItem(5)
            .SetUIActive(!1)
    }
    xDo() {
        for (const i of this.Yal) i.SetUiActive(!1)
    }
    Og() {
        this.cHt(), this.X7e(), this.Udd()
    }
    cHt() {
        var i = this.FMu(this.vMu);
        i && (this.eVi?.RefreshCardItemByShowTalk(i.WhoId, i.BackGroundConfig), this.eVi?.SetLeftAndRight(i
            .Options[0].TidTalkOption, i.Options[1].TidTalkOption))
    }
    X7e() {
        var i, t = this.FMu(this.vMu);
        t && (t = PublicUtil_1.PublicUtil.GetFlowConfigLocalText(t.Tid) ?? "", (i = this.GetText(15))
            .bIsUIActive || this._zc?.PlayLevelSequenceByName("TextIn"), i.SetUIActive(!0), i.SetText(t))
    }
    Udd() {
        this.vMu === SKIP_SHOW_TALK_ID && this.GetButton(20)
            .RootUIComp.SetUIActive(!0)
    }
    W4l(i = !1) {
        if (!this.ZXc || !i) {
            i && (this.ZXc = !0);
            for (const t of this.Yal) t.RefreshItem()
        }
    }
    OnTick(i) {
        for (const t of this.EMu) t.Update();
        this.OFu() && (this.eVi && this.eVi.Update(i), this.NMu(), this.VMu())
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.InputControllerChange, this.XBo), EventSystem_1
            .EventSystem.Add(EventDefine_1.EEventName.OpenView, this.YHt), EventSystem_1.EventSystem.Add(
                EventDefine_1.EEventName.CloseView, this.$Oe);
        var i = this.GetDraggable(14);
        i.OnPointerDragCallBack.Bind(this.B8i), i.OnPointerEndDragCallBack.Bind(this.b8i),
            InputDistributeController_1.InputDistributeController.BindAction(InputMappingsDefine_1
                .actionMappings.UI左摇杆左, this.xMu), InputDistributeController_1.InputDistributeController
            .BindAction(InputMappingsDefine_1.actionMappings.UI左摇杆右, this.UMu), InputDistributeController_1
            .InputDistributeController.BindAction(InputMappingsDefine_1.actionMappings.UI键盘F手柄A, this.PMu),
            InputDistributeController_1.InputDistributeController.BindAction(InputMappingsDefine_1
                .actionMappings.Ui方向左, this.xMu), InputDistributeController_1.InputDistributeController
            .BindAction(InputMappingsDefine_1.actionMappings.Ui方向右, this.UMu), InputDistributeController_1
            .InputDistributeController.BindAction(InputMappingsDefine_1.actionMappings.UI键盘空格, this.PMu)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.InputControllerChange, this.XBo),
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OpenView, this.YHt), EventSystem_1
            .EventSystem.Remove(EventDefine_1.EEventName.CloseView, this.$Oe);
        var i = this.GetDraggable(14);
        i.OnPointerBeginDragCallBack.Unbind(), i.OnPointerDragCallBack.Unbind(), i.OnPointerEndDragCallBack
            .Unbind(), InputDistributeController_1.InputDistributeController.UnBindAction(InputMappingsDefine_1
                .actionMappings.UI左摇杆左, this.xMu), InputDistributeController_1.InputDistributeController
            .UnBindAction(InputMappingsDefine_1.actionMappings.UI左摇杆右, this.UMu), InputDistributeController_1
            .InputDistributeController.UnBindAction(InputMappingsDefine_1.actionMappings.UI键盘F手柄A, this.PMu),
            InputDistributeController_1.InputDistributeController.UnBindAction(InputMappingsDefine_1
                .actionMappings.Ui方向左, this.xMu), InputDistributeController_1.InputDistributeController
            .UnBindAction(InputMappingsDefine_1.actionMappings.Ui方向右, this.UMu), InputDistributeController_1
            .InputDistributeController.UnBindAction(InputMappingsDefine_1.actionMappings.UI键盘空格, this.PMu)
    }
    NMu() {
        var i, t;
        Info_1.Info.IsInTouch() || ((t = Global_1.Global.CharacterController.GetCursorPosition()) ? (t.X ===
            this.AMu?.X || t.X === this.AMu?.X || this.fMu || this.mMu || (this.gMu = !0), this.AMu.X =
            t.X, this.AMu.Y = t.Y, this.gMu && (Global_1.Global.CharacterController.GetViewportSize(this
                    .DXe, this.RXe), i = (0, puerts_1.$unref)(this.DXe) / 2, t = (t.X - i) / i, this.eVi
                .SetCardItemPitchByPercentage(t))) : this.gMu && this.eVi.ClearCardItemRotation())
    }
    VMu() {
        (this.mMu || this.fMu) && this.eVi.SetCardItemInputPitch(this.mMu ? this.MMu : -this.MMu)
    }
    wMu() {
        this.jMu(!0)
    }
    LMu() {
        this.jMu(!1)
    }
    jMu(i) {
        if (this.DMu(!1), this.GetItem(24)
            .SetUIActive(!1), this.GetItem(23)
            .SetUIActive(!1), this.CMu) return this.eVi?.PlaySequenceByName(i ? "DropR" : "DropL"), this.Bbu ? (
            this.W4l(!0), void this.tYc()) : (this.Og(), void(this.CMu = !1));
        this.HMu(), this.eVi?.PlaySequenceByName(i ? "DropR" : "DropL")
    }
    qMu(i) {
        var t;
        if ("ReignsChangePlayerName" === i.Name && (t = i.Params, this.vVi(t.PlayerNameId)),
            "ReignsChangeBackground" === i.Name) {
            const e = i.Params;
            2 === e.ChangeMode ? (this._zc?.PlayLevelSequenceByName("Switch"), this.n0d = !0) : 1 === e
                .ChangeMode ? (this.n0d ? this.WMu(e.Background, "SwitchB") : this.WMu(e.Background, "SwitchA"),
                    this.n0d = !1) : 0 === e.ChangeMode && this.H_d(e.Background)
                .finally(() => {
                    this.n0d && this.WMu(e.Background, "SwitchB"), this.n0d = !1
                })
        }
        return "ReignsAddBuff" === i.Name ? (t = i.Params, this.NEn(t.BuffId)) : ("ReignsSetPropertyVisible" ===
            i.Name && (t = i.Params, this.QMu(t.PropertyId, t.IsVisible)), "ReignsCallCard" === i.Name && (
                t = i.Params, this.KMu(t.CardId)), "ReignsTriggerGuide" === i.Name && this.DMu(!0),
            "JumpTalk" === i.Name && (t = i.Params, this.yMu = t.TalkId), "ReignsCheckSettle" === i.Name ?
            this.UWu(!0) : ("PostAkEvent" === i.Name && (t = i.Params, this.X1n(t)), !0))
    }
    vVi(i) {
        this.GetText(1)
            .SetUIActive(!0), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), i), this.B9e = i, this._zc
            ?.PlayLevelSequenceByName("Title")
    }
    WMu(i, t) {
        this.H_d(i)
            .finally(() => {
                this._zc?.PlayLevelSequenceByName(t)
            })
    }
    async H_d(i) {
        var t = [];
        t.push(this.SetTextureAsync(i, this.GetTexture(19))), t.push(this.SetTextureAsync(i, this.GetTexture(
            26))), await Promise.all(t)
    }
    NEn(i) {
        var t, e, s = ConfigManager_1.ConfigManager.KingShipConfig.GetKingShipBuff(i),
            h = new Map;
        for (const l of this.oku) h.set(l, 0);
        if (1 === s.Type) {
            for (var [r, n] of s.ParamMap)
                if (!this.fvt(r, n)) return !1;
            if (0 < s.Rrounds) {
                this.Dbu.set(s.Id, s.Rrounds);
                for (var [o, a] of s.ParamMap) {
                    var _ = h.get(o) ?? 0;
                    _ += a, h.set(o, _)
                }
            }
        }
        if (0 < s.Rrounds)
            for (const f of this.Yal)
                if (!f.GetIsShowingRoundsBuff()) {
                    f.ShowBuffItem(s.Id, s.Rrounds);
                    break
                } 2 === s.Type && this.Dbu.set(s.Id, s.Rrounds);
        for ([t, e] of h) {
            var u = this.IMu.get(t);
            u && (u.RefreshBuffItem(e, s.Rrounds), u.RefreshUpDownItem())
        }
        return !0
    }
    XMu() {
        var i, t, e = new Map;
        for ([i, t] of this.IMu) e.set(i, t.CurrentCount);
        return e
    }
    YMu() {
        var i, t, e = [];
        for ([i, t] of this.Dbu) {
            var s = ConfigManager_1.ConfigManager.KingShipConfig.GetKingShipBuff(i);
            2 === s.Type && 0 <= t && e.push(...s.ParamMap.keys())
        }
        return e
    }
    HMu() {
        for (var [i, t] of this.Dbu) {
            var e = ConfigManager_1.ConfigManager.KingShipConfig.GetKingShipBuff(i);
            if (1 === e.Type)
                for (var [s, h] of e.ParamMap)
                    if (!this.fvt(s, h)) {
                        this.ZXc = !0;
                        break
                    } t - 1 <= 0 ? this.Dbu.delete(i) : this.Dbu.set(i, t - 1)
        }
        this.W4l();
        for (var [, r] of this.IMu) r.RefreshBuffRounds(), r.RefreshUpDownItem()
    }
    fvt(i, t) {
        let e = t;
        0 !== this.SMu && e < 0 && (e *= 1 - this.SMu * PERCENT_CHANGE), this.IMu.get(i)
            .RefreshAttribute(e);
        for (const s of this.TMu) s.IsSuccess && (KingShipUtil_1.KingShipUtil.CheckEndingList([s], this.XMu(),
                this.YMu()) ? (this.q$c?.PlayLevelSequenceByName("Sweep"), this.GetItem(5)
                .SetUIActive(!0)) : this.GetItem(5)
            .SetUIActive(!1));
        return this.UWu(!1)
    }
    UWu(i) {
        var t = [];
        if (i) t.push(...this.TMu);
        else
            for (const e of this.TMu) e.IsSuccess || t.push(e);
        const e = KingShipUtil_1.KingShipUtil.CheckEndingList(t, this.XMu(), this.YMu());
        if (e) return this.GMu(e), !1;
        if (i)
            for (const s of this.TMu)
                if (!s.IsSuccess) return this.GMu(s), !1;
        return !0
    }
    QMu(i, t) {
        t && this.NZc(), this.IMu.get(i)
            ?.SetIsShow(t);
        let e = !0;
        for (var [, s] of this.IMu)
            if (!s.GetShowItem()
                .IsUIActiveInHierarchy()) {
                e = !1;
                break
            } EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnKingShipAllAttrItemShown, e)
    }
    X1n(i) {
        if (i.EventConfig.Type === IAction_1.EPostAkEvent.Global) {
            const e = (0, AudioSystem_1.parseAudioEventPath)(i.EventConfig.AkEvent);
            if (ModelManager_1.ModelManager.MapModel.CurrentInWorld || i.PersistWhenExitDungeon) AudioSystem_1
                .AudioSystem.PostEvent(e);
            else {
                const s = AudioSystem_1.AudioSystem.PostEvent(e, void 0, {
                    CallbackHandler: (i, t) => {
                        ControllerHolder_1.ControllerHolder.GameAudioController
                            .RemovePostAkEventHandle(s), Log_1.Log.CheckDebug() && Log_1.Log.Debug(
                                "Audio", 5, "[PostAkEventAudio] 全局音频事件Handle移除记录", ["Handle", s], [
                                    "Event", e
                                ])
                    },
                    CallbackMask: 1
                });
                ModelManager_1.ModelManager.MapModel.CurrentInWorld || (ControllerHolder_1.ControllerHolder
                    .GameAudioController.AddPostAkEventHandle(s), Log_1.Log.CheckDebug() && Log_1.Log.Debug(
                        "Audio", 5, "[PostAkEventAudio] 全局音频事件Handle添加记录", ["Handle", s], ["Event", e]))
            }
            Log_1.Log.CheckInfo() && Log_1.Log.Info("Audio", 5, "[Game.Action] PostEvent", ["Event", e])
        }
    }
    KMu(i) {
        var t, e, s = ConfigManager_1.ConfigManager.KingShipConfig.GetReignsCallCard(i);
        s && ("OptionCard" === s.CardType ? (this.eVi?.RefreshCardItemByCallCard(i), e = PublicUtil_1.PublicUtil
                .GetConfigTextByKey("ReignsCard_" + i + "_CardDesc"), (t = this.GetText(15))
                .bIsUIActive || this._zc?.PlayLevelSequenceByName("TextIn"), t.SetUIActive(!0), t.SetText(
                e), this.CMu = !0) : "AchievementCard" === s.CardType ? (this.GetItem(16)
                .SetUIActive(!0), this.kFu++, t = PublicUtil_1.PublicUtil.GetConfigTextByKey("ReignsCard_" +
                    i + "_CardDesc"), this.GetText(18)
                .SetText(t), e = PublicUtil_1.PublicUtil.GetConfigTextByKey("ReignsCard_" + i +
                    "_CardTitle"), this.GetText(17)
                .SetText(e), this.F$c?.PlayLevelSequenceByName("Achievement")) : "BuffCard" === s
            .CardType && (this.eVi?.RefreshCardItemByBuffCard(i), this._zc?.PlayLevelSequenceByName(
                "TextOut"), this.CMu = !0))
    }
    DMu(i) {
        i ? (this.GetItem(21)
                .SetUIActive(!0), this.G$c?.PlayLevelSequenceByName("GuideIn")) : this.G$c
            ?.PlayLevelSequenceByName("GuideOut")
    }
    GMu(i) {
        for (const t of (this.Bbu = i)
                .CardIds) this.eYc.Push(t);
        this.tYc(), this._zc?.PlayLevelSequenceByName("Ending")
    }
    tYc() {
        if (this.eYc.Size <= 0) return this.Bbu.IsSuccess ? void this.CloseMe() : void this.zMu();
        var i, t, e = this.eYc.Pop();
        e && ("OptionCard" === (i = ConfigManager_1.ConfigManager.KingShipConfig.GetReignsCallCard(e))
            .CardType ? this.KMu(e) : "Settlement" === i.CardType ? this.Bbu.IsSuccess ? (t = {
                CardId: e,
                ReignsId: this.Ubu,
                IsSuccess: this.Bbu.IsSuccess,
                NextReignsId: this.DWu
            }, UiManager_1.UiManager.OpenView("KingShipResultView", t), this.CloseMe()) : (t = {
                CardId: e,
                OnCloseCallBack: () => {
                    this.zMu()
                }
            }, this.BFu = !0, this.eVi?.PlayReSetSequence(), UiManager_1.UiManager.OpenView(
                "KingShipFailView", t)) : "StaticImage" === i.CardType && (e = {
                Path: i.CardBackground,
                FlowId: i.StaticImageFlow,
                OnCloseCallBack: () => {
                    this.Bbu && this.tYc()
                }
            }, UiManager_1.UiManager.OpenView("KingShipPlotView", e)))
    }
    FMu(i) {
        for (const t of this.bMu)
            if (t.Id === this.vMu) return t
    }
    $Mu() {
        let t = 0;
        for (let i = 0; i < this.bMu.length; i++)
            if (this.bMu[i].Id === this.vMu) {
                t = i + 1;
                break
            } return t < this.bMu.length ? this.bMu[t].Id : 0
    }
    zMu() {
        var i = this.OpenParam;
        i.UseReducePercent = !0;
        const t = TsInteractionUtils_1.TsInteractionUtils.GetCurrentOpenViewName() === this.Info?.Name;
        UiManager_1.UiManager.OpenView("KingShipLoadingView", i), this.CloseMe(() => {
            t && TsInteractionUtils_1.TsInteractionUtils.RegisterOpenViewName("KingShipMainView")
        })
    }
    nku(i) {
        if ("ReignsAddBuff" === i.Name) {
            i = i.Params, i = ConfigManager_1.ConfigManager.KingShipConfig.GetKingShipBuff(i.BuffId);
            if (1 === i.Type)
                for (var [t, e] of i.ParamMap) this.IMu.get(t)
                    .SetAttributeItem(!0, e)
        }
    }
    OFu() {
        var i;
        return this.BFu || 0 < this.kFu || this.Hod || this.Jud() ? (this.mMu = !1, this.fMu = !1) : !Info_1
            .Info.IsInGamepad() || ((i = ControllerHolder_1.ControllerHolder.UiNavigationNewController
                .GetCurrentNavigationFocusListener()
                ?.GroupName === DEFAULT_NAVIGATION_GROU_NAME) || (this.mMu = !1, this.fMu = !1), i)
    }
    FZc() {
        for (var [, i] of this.IMu)
            if (i.IsShowByKingShip) return void this.GetItem(25)
                .SetUIActive(!0);
        this.GetItem(25)
            .SetUIActive(!1)
    }
    NZc() {
        this.GetItem(25)
            .SetUIActive(!0)
    }
    Jud() {
        var i = 0 < ModelManager_1.ModelManager.GuideModel.GetRunningWithoutPendingGroupIdList()
            .length;
        return i && this.eVi?.PlayReSetSequence(), i
    }
}
exports.KingShipMainView = KingShipMainView;
//# sourceMappingURL=KingShipMainView.js.map
