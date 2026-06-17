"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PhantomManagerConfigSharePopItem = void 0;
const puerts_1 = require("puerts"),
    UE = require("ue"),
    Time_1 = require("../../../../../../Core/Common/Time"),
    CommonDefine_1 = require("../../../../../../Core/Define/CommonDefine"),
    TimerSystem_1 = require("../../../../../../Core/Timer/TimerSystem"),
    StringUtils_1 = require("../../../../../../Core/Utils/StringUtils"),
    Platform_1 = require("../../../../../../Launcher/Platform/Platform"),
    EventDefine_1 = require("../../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../../Common/Event/EventSystem"),
    PublicUtil_1 = require("../../../../../Common/PublicUtil"),
    ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    UiViewBase_1 = require("../../../../../Ui/Base/UiViewBase"),
    LevelSequencePlayer_1 = require("../../../../Common/LevelSequencePlayer"),
    ConfirmBoxDefine_1 = require("../../../../ConfirmBox/ConfirmBoxDefine"),
    LogReportDefine_1 = require("../../../../LogReport/LogReportDefine"),
    Info_1 = require("../../../../../../Core/Common/Info");
class PhantomManagerConfigSharePopItem extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.LevelSequence = void 0, this.olC = !1, this.nlC = () => {
            ControllerHolder_1.ControllerHolder.PhantomBattleController.RequestPhBaPlanUpdatePlan()
                .then(e => {
                    var r;
                    e && (this.GetItem(3)
                        ?.SetUIActive(!1), ControllerHolder_1.ControllerHolder
                        .ScrollingTipsController.ShowTipsByTextId(
                            "PhantomProject_ShareImport_Des_7"), (e = new LogReportDefine_1
                            .PhantomDiscardPlanShareReport)
                        .i_type = 1, r = ModelManager_1.ModelManager.PhantomBattleModel
                        .GetPhantomConfigData(), e.s_my_code = r.SelfPhantomConfigCode,
                        ControllerHolder_1.ControllerHolder.LogReportController.LogReport(e))
                })
        }, this.slC = () => {
            const e = ModelManager_1.ModelManager.PhantomBattleModel.GetPhantomConfigData();
            var r = !e.PhantomSelfConfigNeedUpdate,
                o = e.SelfPhantomConfigCode;
            let t = PublicUtil_1.PublicUtil.GetConfigTextByKey("PhantomProject_ShareContent");
            t = StringUtils_1.StringUtils.Format(t, ModelManager_1.ModelManager.FunctionModel
            .GetPlayerName() ?? "", o);
            var o = new LogReportDefine_1.PhantomDiscardPlanShareReport;
            o.i_type = 2, o.s_my_code = e.SelfPhantomConfigCode, ControllerHolder_1.ControllerHolder
                .LogReportController.LogReport(o), r ? this.VgC(t) : e.ConfirmBoxLoginSet.has(466) ? 2 === e
                .ConfigViewShareUpdateSelect ? this.alC() : this.VgC(t) : (this.olC = !1, (o =
                        new ConfirmBoxDefine_1.ConfirmBoxDataNew(466))
                    .HasToggle = !0, r = PublicUtil_1.PublicUtil.GetConfigTextByKey(
                        "PhantomProject_CommonText"), o.ToggleText = r, o.IsEscViewTriggerCallBack = !1, o
                    .SetToggleFunction(e => {
                        this.olC = e
                    }), o.FunctionMap.set(1, () => {
                        this.VgC(t), this.olC && (e.ConfirmBoxLoginSet.add(466), e
                            .ConfigViewShareUpdateSelect = 1)
                    }), o.FunctionMap.set(2, () => {
                        this.alC(), this.olC && (e.ConfirmBoxLoginSet.add(466), e
                            .ConfigViewShareUpdateSelect = 2)
                    }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(o))
        }, this.hlC = () => {
            if (Platform_1.Platform.IsCloudGame()) {
                let e;
                const r = (0, puerts_1.$ref)("");
                UE.KuroCloudGameWrapper.ClipBoardPaste(), TimerSystem_1.GameplayTimerSystem.Delay(() => {
                    UE.LGUIBPLibrary.ClipBoardPaste(r), e = (0, puerts_1.$unref)(r), StringUtils_1
                        .StringUtils.IsEmpty(e) || this.GetInputText(4)
                        .SetText(e, !0)
                }, 200)
            } else {
                var e = (0, puerts_1.$ref)("");
                UE.LGUIBPLibrary.ClipBoardPaste(e), e = (0, puerts_1.$unref)(e), StringUtils_1.StringUtils
                    .IsEmpty(e) || this.GetInputText(4)
                    .SetText(e, !0)
            }
        }, this.llC = () => {
            if (this.GetTimeValid()) {
                const r = this.GetInputText(4)
                    .GetText();
                this._lC(r) ? (this.GetButton(6)
                    ?.RootUIComp.SetUIActive(!1), this.GetItem(7)
                    ?.SetUIActive(!0), ControllerHolder_1.ControllerHolder.PhantomBattleController
                    .RequestPhBaPlanFindPlan(r)
                    .then(t => {
                        const i = ModelManager_1.ModelManager.PhantomBattleModel
                            .GetPhantomConfigData();
                        var e;
                        this.GetButton(6)
                            ?.RootUIComp.SetUIActive(!0), this.GetItem(7)
                            ?.SetUIActive(!1), i.LastSharedCheckTime = Time_1.Time.Now, t ? ((e =
                                    new LogReportDefine_1.PhantomDiscardPlanShareReport)
                                .i_type = 3, e.s_others_code = r, ControllerHolder_1
                                .ControllerHolder.LogReportController.LogReport(e), (e =
                                    new ConfirmBoxDefine_1.ConfirmBoxDataNew(467))
                                .SetTextArgs(t.Qzg.H8n), e.FunctionMap.set(2, () => {
                                    if (t.Qzg) {
                                        i.PhantomSelfConfigNeedUpdate = !t.ltC;
                                        const r = [];
                                        var e = new Set;
                                        for (const o of ConfigManager_1.ConfigManager
                                                .PhantomBattleConfig
                                            .GetPhantomFetterGroupList()) r.push(o.Id), e.add(o
                                            .Id);
                                        ModelManager_1.ModelManager.PhantomBattleModel
                                            .CacheShareConfigData(t.Qzg), ControllerHolder_1
                                            .ControllerHolder.PhantomBattleController
                                            .RequestPhBaPlanSaveUsePlan(!1, e)
                                            .then(e => {
                                                e ? (i.DoLogReport(r), ControllerHolder_1
                                                    .ControllerHolder
                                                    .ScrollingTipsController
                                                    .ShowTipsByTextId(
                                                        "PhantomProject_ShareImport_Des_12"
                                                        ), this.CloseMe(), EventSystem_1
                                                    .EventSystem.Emit(EventDefine_1
                                                        .EEventName
                                                        .OnPhantomConfigManagerDataUpdate,
                                                        !0)) : i.DoCacheDataUpdate(!1)
                                            })
                                    }
                                }), ControllerHolder_1.ControllerHolder.ConfirmBoxController
                                .ShowConfirmBoxNew(e)) : this.GetInputText(4)
                            .SetText("")
                    })) : ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId(
                    "PhantomProject_ShareImport_Des_13")
            } else ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId(
                "PhantomProject_ShareImport_Des_14")
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UIButtonComponent],
            [2, UE.UIButtonComponent],
            [3, UE.UIItem],
            [4, UE.UITextInputComponent],
            [5, UE.UIButtonComponent],
            [6, UE.UIButtonComponent],
            [7, UE.UIItem],
            [8, UE.UIItem]
        ], this.BtnBindInfo = [
            [1, this.nlC],
            [2, this.slC],
            [5, this.hlC],
            [6, this.llC]
        ]
    }
    OnStart() {
        this.GetText(0)
            ?.SetText(ModelManager_1.ModelManager.PhantomBattleModel.GetSelfPhantomConfigCode()), this.GetItem(
                3)
            ?.SetUIActive(ModelManager_1.ModelManager.PhantomBattleModel.GetPhantomConfigData()
                .PhantomSelfConfigNeedUpdate);
        var e = Info_1.Info.IsHomeConsolePlatform();
        this.GetButton(2)
            ?.RootUIComp.SetUIActive(!e), this.GetButton(5)
            ?.RootUIComp.SetUIActive(!e), this.LevelSequence = new LevelSequencePlayer_1.LevelSequencePlayer(
                this.GetItem(8)), this.LevelSequence.PlayLevelSequenceByName("Progressing")
    }
    GetTimeValid() {
        var e = ModelManager_1.ModelManager.PhantomBattleModel.GetPhantomConfigData()
            .LastSharedCheckTime;
        return Time_1.Time.Now - e >= ConfigManager_1.ConfigManager.PhantomBattleConfig
        .GetPhantomSharedCodeCd() * CommonDefine_1.THOUSAND
    }
    VgC(e) {
        UE.LGUIBPLibrary.ClipBoardCopy(e), ControllerHolder_1.ControllerHolder.ScrollingTipsController
            .ShowTipsByTextId("PhantomProject_ShareImport_Des_8")
    }
    alC() {
        ControllerHolder_1.ControllerHolder.PhantomBattleController.RequestPhBaPlanUpdatePlan()
            .then(e => {
                e && this.GetItem(3)
                    ?.SetUIActive(!1);
                var e = PublicUtil_1.PublicUtil.GetConfigTextByKey("PhantomProject_ShareContent"),
                    r = ModelManager_1.ModelManager.PhantomBattleModel.GetPhantomConfigData()
                    .SelfPhantomConfigCode,
                    e = StringUtils_1.StringUtils.Format(e, ModelManager_1.ModelManager.FunctionModel
                        .GetPlayerName() ?? "", r);
                this.VgC(e)
            })
    }
    _lC(e) {
        var r = ConfigManager_1.ConfigManager.PhantomBattleConfig.GetPhantomManagerShareCodeMax(),
            o = ConfigManager_1.ConfigManager.PhantomBattleConfig.GetPhantomManagerShareCodeMin();
        return !(e.length < o || e.length > r) && StringUtils_1.StringUtils.CheckIsOnlyLettersAndNumbers(e)
    }
}
exports.PhantomManagerConfigSharePopItem = PhantomManagerConfigSharePopItem;
//# sourceMappingURL=PhantomManagerConfigSharePopItem.js.map
