"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PhantomManagerConfigSharePopItem = void 0;
const puerts_1 = require("puerts");
UE = require("ue");
Time_1 = require("../../../../../../Core/Common/Time");
CommonDefine_1 = require("../../../../../../Core/Define/CommonDefine");
TimerSystem_1 = require("../../../../../../Core/Timer/TimerSystem");
StringUtils_1 = require("../../../../../../Core/Utils/StringUtils");
Platform_1 = require("../../../../../../Launcher/Platform/Platform");
EventDefine_1 = require("../../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../../Common/Event/EventSystem");
PublicUtil_1 = require("../../../../../Common/PublicUtil");
ConfigManager_1 = require("../../../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../../../Manager/ModelManager");
UiViewBase_1 = require("../../../../../Ui/Base/UiViewBase");
LevelSequencePlayer_1 = require("../../../../Common/LevelSequencePlayer");
ConfirmBoxDefine_1 = require("../../../../ConfirmBox/ConfirmBoxDefine");
LogReportDefine_1 = require("../../../../LogReport/LogReportDefine");
class PhantomManagerConfigSharePopItem extends UiViewBase_1.UiViewBase
{
    constructor()
    {
        super(...arguments);
        this.LevelSequence = void 0;
        this.olC = !1;
        this.nlC = () =>
        {
            ControllerHolder_1.ControllerHolder.PhantomBattleController.RequestPhBaPlanUpdatePlan().then(e =>
            {
                var r;
                e && (this.GetItem(3)?.SetUIActive(!1), ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("PhantomProject_ShareImport_Des_7"), (e = new LogReportDefine_1.PhantomDiscardPlanShareReport).i_type = 1; r = ModelManager_1.ModelManager.PhantomBattleModel.GetPhantomConfigData(); e.s_my_code = r.SelfPhantomConfigCode, ControllerHolder_1.ControllerHolder.LogReportController.LogReport(e))
            })
        };
        this.slC = () =>
        {
            const e = ModelManager_1.ModelManager.PhantomBattleModel.GetPhantomConfigData();
            var r = !e.PhantomSelfConfigNeedUpdate;
            t = e.SelfPhantomConfigCode;
            let o = PublicUtil_1.PublicUtil.GetConfigTextByKey("PhantomProject_ShareContent");
            o = StringUtils_1.StringUtils.Format(o, ModelManager_1.ModelManager.FunctionModel.GetPlayerName() ?? "", t);
            var t = new LogReportDefine_1.PhantomDiscardPlanShareReport;
            t.i_type = 2;
            t.s_my_code = e.SelfPhantomConfigCode, ControllerHolder_1.ControllerHolder.LogReportController.LogReport(t), r ? this.VgC(o) : e.ConfirmBoxLoginSet.has(466) ? 2 === e.ConfigViewShareUpdateSelect ? this.alC() : this.VgC(o) : (this.olC = !1, (t = new ConfirmBoxDefine_1.ConfirmBoxDataNew(466)).HasToggle = !0; r = PublicUtil_1.PublicUtil.GetConfigTextByKey("PhantomProject_CommonText"); t.ToggleText = r; t.IsEscViewTriggerCallBack = !1; t.SetToggleFunction(e =>
            {
                this.olC = e
            }), t.FunctionMap.set(1, () =>
            {
                this.VgC(o);
                this.olC && (e.ConfirmBoxLoginSet.add(466); e.ConfigViewShareUpdateSelect = 1)
            }), t.FunctionMap.set(2, () =>
            {
                this.alC();
                this.olC && (e.ConfirmBoxLoginSet.add(466); e.ConfigViewShareUpdateSelect = 2)
            }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(t))
        };
        this.hlC = () =>
        {
            if (Platform_1.Platform.IsCloudGame())
            {
                let e;
                const r = (0, puerts_1.$ref)("");
                UE.KuroCloudGameWrapper.ClipBoardPaste(), TimerSystem_1.GameplayTimerSystem.Delay(() =>
                {
                    UE.LGUIBPLibrary.ClipBoardPaste(r);
                    e = (0, puerts_1.$unref)(r), StringUtils_1.StringUtils.IsEmpty(e) || this.GetInputText(4).SetText(e, !0)
                }, 200)
            }
            else
            {
                var e = (0, puerts_1.$ref)("");
                UE.LGUIBPLibrary.ClipBoardPaste(e);
                e = (0, puerts_1.$unref)(e), StringUtils_1.StringUtils.IsEmpty(e) || this.GetInputText(4).SetText(e, !0)
            }
        };
        this.llC = () =>
        {
            if (this.GetTimeValid())
            {
                const r = this.GetInputText(4).GetText();
                this._lC(r) ? (this.GetButton(6)?.RootUIComp.SetUIActive(!1); this.GetItem(7)?.SetUIActive(!0), ControllerHolder_1.ControllerHolder.PhantomBattleController.RequestPhBaPlanFindPlan(r).then(o =>
                {
                    const i = ModelManager_1.ModelManager.PhantomBattleModel.GetPhantomConfigData();
                    var e;
                    this.GetButton(6)?.RootUIComp.SetUIActive(!0);
                    this.GetItem(7)?.SetUIActive(!1);
                    i.LastSharedCheckTime = Time_1.Time.Now, o ? ((e = new LogReportDefine_1.PhantomDiscardPlanShareReport).i_type = 3; e.s_others_code = r, ControllerHolder_1.ControllerHolder.LogReportController.LogReport(e), (e = new ConfirmBoxDefine_1.ConfirmBoxDataNew(467)).SetTextArgs(o.Qzg.H8n), e.FunctionMap.set(2, () =>
                    {
                        if (o.Qzg)
                        {
                            i.PhantomSelfConfigNeedUpdate = !o.ltC;
                            const r = [];
                            var e = new Set;
                            for (const t of ConfigManager_1.ConfigManager.PhantomBattleConfig.GetPhantomFetterGroupList()) r.push(t.Id), e.add(t.Id);
                            ModelManager_1.ModelManager.PhantomBattleModel.CacheShareConfigData(o.Qzg), ControllerHolder_1.ControllerHolder.PhantomBattleController.RequestPhBaPlanSaveUsePlan(!1, e).then(e =>
                            {
                                e ? (i.DoLogReport(r), ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("PhantomProject_ShareImport_Des_12"); this.CloseMe(), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnPhantomConfigManagerDataUpdate, !0)) : i.DoCacheDataUpdate(!1)
                            })
                        }
                    }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(e)) : this.GetInputText(4).SetText("")
                })) : ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("PhantomProject_ShareImport_Des_13")
            }
            else ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("PhantomProject_ShareImport_Des_14")
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIText], [1, UE.UIButtonComponent], [2, UE.UIButtonComponent], [3, UE.UIItem], [4, UE.UITextInputComponent], [5, UE.UIButtonComponent], [6, UE.UIButtonComponent], [7, UE.UIItem], [8, UE.UIItem]];
        this.BtnBindInfo = [[1;
this.nlC], [2;
this.slC], [5;
this.hlC], [6;
this.llC]]
    }
    OnStart()
    {
        this.GetText(0)?.SetText(ModelManager_1.ModelManager.PhantomBattleModel.GetSelfPhantomConfigCode());
        this.GetItem(3)?.SetUIActive(ModelManager_1.ModelManager.PhantomBattleModel.GetPhantomConfigData().PhantomSelfConfigNeedUpdate);
        var e = Platform_1.Platform.IsPs5Platform();
        this.GetButton(2)?.RootUIComp.SetUIActive(!e);
        this.GetButton(5)?.RootUIComp.SetUIActive(!e);
        this.LevelSequence = new LevelSequencePlayer_1.LevelSequencePlayer(this.GetItem(8));
        this.LevelSequence.PlayLevelSequenceByName("Progressing")
    }
    GetTimeValid()
    {
        var e = ModelManager_1.ModelManager.PhantomBattleModel.GetPhantomConfigData().LastSharedCheckTime;
        return Time_1.Time.Now - e >= ConfigManager_1.ConfigManager.PhantomBattleConfig.GetPhantomSharedCodeCd() * CommonDefine_1.THOUSAND
    }
    VgC(e)
    {
        UE.LGUIBPLibrary.ClipBoardCopy(e), ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("PhantomProject_ShareImport_Des_8")
    }
    alC()
    {
        ControllerHolder_1.ControllerHolder.PhantomBattleController.RequestPhBaPlanUpdatePlan().then(e =>
        {
            e && this.GetItem(3)?.SetUIActive(!1);
            var e = PublicUtil_1.PublicUtil.GetConfigTextByKey("PhantomProject_ShareContent");
            r = ModelManager_1.ModelManager.PhantomBattleModel.GetPhantomConfigData().SelfPhantomConfigCode;
            e = StringUtils_1.StringUtils.Format(e, ModelManager_1.ModelManager.FunctionModel.GetPlayerName() ?? "", r);
            this.VgC(e)
        })
    }
    _lC(e)
    {
        var r = ConfigManager_1.ConfigManager.PhantomBattleConfig.GetPhantomManagerShareCodeMax();
        t = ConfigManager_1.ConfigManager.PhantomBattleConfig.GetPhantomManagerShareCodeMin();
        return !(e.length < t || e.length > r) && StringUtils_1.StringUtils.CheckIsOnlyLettersAndNumbers(e)
    }
}
exports.PhantomManagerConfigSharePopItem = PhantomManagerConfigSharePopItem;
//# sourceMappingURL=PhantomManagerConfigSharePopItem.js.map
