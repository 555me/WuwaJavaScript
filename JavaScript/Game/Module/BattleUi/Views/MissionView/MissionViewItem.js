"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.MissionViewItem = void 0;
const UE = require("ue");
CustomPromise_1 = require("../../../../../Core/Common/CustomPromise");
Info_1 = require("../../../../../Core/Common/Info");
Log_1 = require("../../../../../Core/Common/Log");
Queue_1 = require("../../../../../Core/Container/Queue");
Protocol_1 = require("../../../../../Core/Define/Net/Protocol");
TimerSystem_1 = require("../../../../../Core/Timer/TimerSystem");
StringUtils_1 = require("../../../../../Core/Utils/StringUtils");
EventDefine_1 = require("../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../Common/Event/EventSystem");
PublicUtil_1 = require("../../../../Common/PublicUtil");
InputSettings_1 = require("../../../../InputSettings/InputSettings");
InputSettingsManager_1 = require("../../../../InputSettings/InputSettingsManager");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../../Manager/ModelManager");
InputDistributeController_1 = require("../../../../Ui/InputDistribute/InputDistributeController");
InputMappingsDefine_1 = require("../../../../Ui/InputDistribute/InputMappingsDefine");
ActivityControllerHolder_1 = require("../../../Activity/ActivityControllerHolder");
LevelSequencePlayer_1 = require("../../../Common/LevelSequencePlayer");
ConfirmBoxDefine_1 = require("../../../ConfirmBox/ConfirmBoxDefine");
GeneralLogicTreeController_1 = require("../../../GeneralLogicTree/GeneralLogicTreeController");
GeneralLogicTreeUtil_1 = require("../../../GeneralLogicTree/GeneralLogicTreeUtil");
FastReturnUtil_1 = require("../../../QuestNew/FastReturnUtil");
QuestUtil_1 = require("../../../QuestNew/QuestUtil");
BattleUiDefine_1 = require("../../BattleUiDefine");
BattleChildView_1 = require("../BattleChildView/BattleChildView");
FishingEntrustNavigationItem_1 = require("./FishingEntrustNavigationItem");
MissionPanelStep_1 = require("./MissionPanelStep");
MissionViewStepTextUtil_1 = require("./MissionViewStepTextUtil");
class ShortcutKeyController
{
    constructor()
    {
        this.OQt = void 0;
        this.v9a = 0;
        this.ShortcutKeyRoot = void 0;
        this.ShortcutKeySprite = void 0;
        this.ShortcutTextComp = void 0;
        this.vct = 0;
        this.mW1 = void 0;
        this.pct = !1;
        this.bMe = (t, e) =>
        {
            1 === e && this.OnShortcutKeyClick()
        };
        this.UpdateShortcutButton = () =>
        {
            this.fW1();
            this.gW1(this.vct)
        }
    }
    get ShowData()
    {
        return ModelManager_1.ModelManager.BattleUiModel.GetMissionViewData(this.v9a)
    }
    Init(t, e, i, s, n)
    {
        this.OQt = t;
        this.v9a = e;
        this.ShortcutKeyRoot = i;
        this.ShortcutKeySprite = s;
        this.ShortcutTextComp = n
    }
    OnPanelShow()
    {
        this.UpdateShortcutButton()
    }
    OnPanelHide()
    {
        this.gW1(0)
    }
    OnProcessStart()
    {
        this.gW1(0)
    }
    OnProcessEnd()
    {
        this.UpdateShortcutButton()
    }
    Dispose()
    {
        InputDistributeController_1.InputDistributeController.UnBindAction(InputMappingsDefine_1.actionMappings.玩法放弃; this.bMe), InputDistributeController_1.InputDistributeController.UnBindAction(InputMappingsDefine_1.actionMappings.任务追踪; this.bMe)
    }
    fW1()
    {
        var t = void(this.vct = 0);
        0 === this.ShowData?.DataSource && (t = ModelManager_1.ModelManager.GeneralLogicTreeModel.GetBehaviorTree(this.ShowData.Id)) && (this.vct = t.GetCurrentNodeShortcutShow())
    }
    gW1(t)
    {
        let e = void 0;
        switch (0 === this.ShowData?.DataSource && (e = ModelManager_1.ModelManager.GeneralLogicTreeModel.GetBehaviorTree(this.ShowData.Id)), t)
        {
            case 0:
                InputDistributeController_1.InputDistributeController.UnBindAction(InputMappingsDefine_1.actionMappings.玩法放弃; this.bMe), InputDistributeController_1.InputDistributeController.UnBindAction(InputMappingsDefine_1.actionMappings.任务追踪; this.bMe);
                this.ShortcutKeyRoot.SetUIActive(!1);
                break;
            case 1:
            {
                let t = e.GetGiveUpText();
                if (t = t || ConfigManager_1.ConfigManager.TextConfig.GetTextById("GeneralLogicTreeGiveUp"), Info_1.Info.IsInKeyBoard())
                {
                    var i = InputSettingsManager_1.InputSettingsManager.GetActionBinding(InputMappingsDefine_1.actionMappings.玩法放弃);
                    if (!i)
                    {
                        this.ShortcutKeyRoot.SetUIActive(!1);
                        break
                    }
                    i = i.GetPcKey();
                    if (!i)
                    {
                        this.ShortcutKeyRoot.SetUIActive(!1), Log_1.Log.CheckError() && Log_1.Log.Error("GeneralLogicTree", 19, "pcKey为空", ["actionMapping", InputMappingsDefine_1.actionMappings.玩法放弃]);
                        break
                    }
                    i = `<texture=${i.GetKeyIconPath()}/>` + t;
                    this.ShortcutTextComp.SetText(i)
                }
                else Info_1.Info.IsInGamepad() ? (i = this.Nct(InputMappingsDefine_1.actionMappings.玩法放弃, t) ?? t; this.ShortcutTextComp.SetText(i)) : (i = `<texture=${ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath("FightMissionStop")}/>` + t; this.ShortcutTextComp.SetText(i));
                this.ShortcutTextComp.SetAlpha(1);
                this.ShortcutTextComp.SetUIActive(!0);
                this.ShortcutKeySprite.SetUIActive(!1);
                this.ShortcutKeyRoot.SetUIActive(!0), InputDistributeController_1.InputDistributeController.UnBindAction(InputMappingsDefine_1.actionMappings.玩法放弃; this.bMe), InputDistributeController_1.InputDistributeController.BindAction(InputMappingsDefine_1.actionMappings.玩法放弃; this.bMe);
                break
            }
            case 3:
            {
                let t = e.GetGiveUpText();
                if (t = t || ConfigManager_1.ConfigManager.TextConfig.GetTextById("ChallengeAgain"), Info_1.Info.IsInKeyBoard())
                {
                    i = InputSettingsManager_1.InputSettingsManager.GetActionBinding(InputMappingsDefine_1.actionMappings.重新挑战);
                    if (!i)
                    {
                        this.ShortcutKeyRoot.SetUIActive(!1);
                        break
                    }
                    i = i.GetPcKey();
                    if (!i)
                    {
                        this.ShortcutKeyRoot.SetUIActive(!1), Log_1.Log.CheckError() && Log_1.Log.Error("GeneralLogicTree", 19, "pcKey为空", ["actionMapping", InputMappingsDefine_1.actionMappings.重新挑战]);
                        break
                    }
                    i = `<texture=${i.GetKeyIconPath()}/>` + t;
                    this.ShortcutTextComp.SetText(i)
                }
                else Info_1.Info.IsInGamepad() ? (i = this.Nct(InputMappingsDefine_1.actionMappings.重新挑战, t) ?? t; this.ShortcutTextComp.SetText(i)) : (i = ConfigManager_1.ConfigManager.TextConfig.GetTextById("ChallengeAgain_mobile") ?? t; this.ShortcutTextComp.SetText(i));
                this.ShortcutTextComp.SetAlpha(1);
                this.ShortcutTextComp.SetUIActive(!0);
                this.ShortcutKeyRoot.SetUIActive(!0);
                this.ShortcutKeySprite.SetUIActive(!1);
                break
            }
            case 2:
            {
                i = InputSettingsManager_1.InputSettingsManager.GetActionBinding(InputMappingsDefine_1.actionMappings.任务追踪);
                if (!i)
                {
                    this.ShortcutKeyRoot.SetUIActive(!1), Log_1.Log.CheckError() && Log_1.Log.Error("GeneralLogicTree", 19, "找不到actionBinding配置", ["actionMapping", InputMappingsDefine_1.actionMappings.任务追踪]);
                    break
                }
                InputDistributeController_1.InputDistributeController.UnBindAction(InputMappingsDefine_1.actionMappings.任务追踪; this.bMe), InputDistributeController_1.InputDistributeController.BindAction(InputMappingsDefine_1.actionMappings.任务追踪; this.bMe);
                var s = ConfigManager_1.ConfigManager.TextConfig.GetTextById("QuestCommunicateCallback");
                let t = s;
                if (Info_1.Info.IsInKeyBoard())
                {
                    i = i.GetPcKey();
                    if (!i)
                    {
                        this.ShortcutKeyRoot.SetUIActive(!1), Log_1.Log.CheckError() && Log_1.Log.Error("GeneralLogicTree", 19, "pcKey为空", ["actionMapping", InputMappingsDefine_1.actionMappings.任务追踪]);
                        break
                    }
                    i = i.GetKeyIconPath();
                    t = `<texture=${i}/>` + s
                }
                else Info_1.Info.IsInGamepad() && (t = this.Nct(InputMappingsDefine_1.actionMappings.任务追踪, s) ?? s);
                this.ShortcutTextComp.SetText(t);
                this.ShortcutTextComp.SetAlpha(1);
                this.ShortcutTextComp.SetUIActive(!0);
                this.ShortcutKeyRoot.SetUIActive(!0);
                this.ShortcutKeySprite.SetUIActive(!1);
                break
            }
            case 4:
                this.CW1() ? (InputDistributeController_1.InputDistributeController.UnBindAction(InputMappingsDefine_1.actionMappings.任务追踪; this.bMe), InputDistributeController_1.InputDistributeController.BindAction(InputMappingsDefine_1.actionMappings.任务追踪; this.bMe)) : this.ShortcutKeyRoot.SetUIActive(!1);
                break;
            case 5:
            {
                i = InputSettingsManager_1.InputSettingsManager.GetActionBinding(InputMappingsDefine_1.actionMappings.任务追踪);
                if (!i)
                {
                    this.ShortcutKeyRoot.SetUIActive(!1), Log_1.Log.CheckError() && Log_1.Log.Error("GeneralLogicTree", 19, "找不到actionBinding配置", ["actionMapping", InputMappingsDefine_1.actionMappings.任务追踪]);
                    break
                }
                InputDistributeController_1.InputDistributeController.UnBindAction(InputMappingsDefine_1.actionMappings.任务追踪; this.bMe), InputDistributeController_1.InputDistributeController.BindAction(InputMappingsDefine_1.actionMappings.任务追踪; this.bMe);
                s = ConfigManager_1.ConfigManager.TextConfig.GetTextById("QuestTrack_ReadMessage") ?? "";
                let t = s;
                if (Info_1.Info.IsInKeyBoard())
                {
                    i = i.GetPcKey();
                    if (!i)
                    {
                        this.ShortcutKeyRoot.SetUIActive(!1), Log_1.Log.CheckError() && Log_1.Log.Error("GeneralLogicTree", 19, "pcKey为空", ["actionMapping", InputMappingsDefine_1.actionMappings.任务追踪]);
                        break
                    }
                    i = i.GetKeyIconPath();
                    t = `<texture=${i}/>` + s
                }
                else Info_1.Info.IsInGamepad() && (t = this.Nct(InputMappingsDefine_1.actionMappings.任务追踪, s) ?? s);
                this.ShortcutTextComp.SetText(t);
                this.ShortcutTextComp.SetAlpha(1);
                this.ShortcutTextComp.SetUIActive(!0);
                this.ShortcutKeyRoot.SetUIActive(!0);
                this.ShortcutKeySprite.SetUIActive(!1);
                break
            }
            case 6:
            {
                i = InputSettingsManager_1.InputSettingsManager.GetActionBinding(InputMappingsDefine_1.actionMappings.任务追踪);
                if (!i)
                {
                    this.ShortcutKeyRoot.SetUIActive(!1), Log_1.Log.CheckError() && Log_1.Log.Error("GeneralLogicTree", 75, "找不到actionBinding配置", ["actionMapping", InputMappingsDefine_1.actionMappings.任务追踪]);
                    break
                }
                InputDistributeController_1.InputDistributeController.UnBindAction(InputMappingsDefine_1.actionMappings.任务追踪; this.bMe), InputDistributeController_1.InputDistributeController.BindAction(InputMappingsDefine_1.actionMappings.任务追踪; this.bMe);
                var s = FastReturnUtil_1.FastReturnUtil.Resolve(e);
                n = s?.TrackReturnDungeon ? "QuestTrack_DungeonQuickReturn" : "QuestTrack_QuestQuickReturn";
                n = ConfigManager_1.ConfigManager.TextConfig.GetTextById(n) ?? "快速返回";
                s = s?.TidTip ? PublicUtil_1.PublicUtil.GetConfigTextByKey(s.TidTip) ?? n : n;
                let t = s;
                if (Info_1.Info.IsInKeyBoard())
                {
                    n = i.GetPcKey();
                    if (!n)
                    {
                        this.ShortcutKeyRoot.SetUIActive(!1), Log_1.Log.CheckError() && Log_1.Log.Error("GeneralLogicTree", 75, "pcKey为空", ["actionMapping", InputMappingsDefine_1.actionMappings.任务追踪]);
                        break
                    }
                    i = n.GetKeyIconPath();
                    t = `<texture=${i}/>` + s
                }
                else Info_1.Info.IsInGamepad() && (t = this.Nct(InputMappingsDefine_1.actionMappings.任务追踪, s) ?? s);
                this.ShortcutTextComp.SetText(t);
                this.ShortcutTextComp.SetAlpha(1);
                this.ShortcutTextComp.SetUIActive(!0);
                this.ShortcutKeyRoot.SetUIActive(!0);
                this.ShortcutKeySprite.SetUIActive(!1);
                break
            }
            case 7:
            {
                n = InputSettingsManager_1.InputSettingsManager.GetActionBinding(InputMappingsDefine_1.actionMappings.任务追踪);
                if (!n)
                {
                    this.ShortcutKeyRoot.SetUIActive(!1), Log_1.Log.CheckError() && Log_1.Log.Error("GeneralLogicTree", 19, "找不到actionBinding配置", ["actionMapping", InputMappingsDefine_1.actionMappings.任务追踪]);
                    break
                }
                InputDistributeController_1.InputDistributeController.UnBindAction(InputMappingsDefine_1.actionMappings.任务追踪; this.bMe), InputDistributeController_1.InputDistributeController.BindAction(InputMappingsDefine_1.actionMappings.任务追踪; this.bMe);
                i = ConfigManager_1.ConfigManager.TextConfig.GetTextById("QuestBranch_Track") ?? "查看分线";
                let t = i;
                if (Info_1.Info.IsInKeyBoard())
                {
                    s = n.GetPcKey();
                    if (!s)
                    {
                        this.ShortcutKeyRoot.SetUIActive(!1), Log_1.Log.CheckError() && Log_1.Log.Error("GeneralLogicTree", 19, "pcKey为空", ["actionMapping", InputMappingsDefine_1.actionMappings.任务追踪]);
                        break
                    }
                    n = s.GetKeyIconPath();
                    t = `<texture=${n}/>` + i
                }
                else Info_1.Info.IsInGamepad() && (t = this.Nct(InputMappingsDefine_1.actionMappings.任务追踪, i) ?? i);
                this.ShortcutTextComp.SetText(t);
                this.ShortcutTextComp.SetAlpha(1);
                this.ShortcutTextComp.SetUIActive(!0);
                this.ShortcutKeyRoot.SetUIActive(!0);
                this.ShortcutKeySprite.SetUIActive(!1);
                break
            }
            case 8:
            {
                s = InputSettingsManager_1.InputSettingsManager.GetActionBinding(InputMappingsDefine_1.actionMappings.任务追踪);
                if (!s)
                {
                    this.ShortcutKeyRoot.SetUIActive(!1), Log_1.Log.CheckError() && Log_1.Log.Error("GeneralLogicTree", 110, "找不到actionBinding配置", ["actionMapping", InputMappingsDefine_1.actionMappings.任务追踪]);
                    break
                }
                InputDistributeController_1.InputDistributeController.UnBindAction(InputMappingsDefine_1.actionMappings.任务追踪; this.bMe), InputDistributeController_1.InputDistributeController.BindAction(InputMappingsDefine_1.actionMappings.任务追踪; this.bMe);
                n = ConfigManager_1.ConfigManager.TextConfig.GetMultiTextByKey("Sheriff_HudDesc_2") ?? "查看案情进展";
                let t = n;
                if (Info_1.Info.IsInKeyBoard())
                {
                    i = s.GetPcKey();
                    if (!i)
                    {
                        this.ShortcutKeyRoot.SetUIActive(!1), Log_1.Log.CheckError() && Log_1.Log.Error("GeneralLogicTree", 110, "pcKey为空", ["actionMapping", InputMappingsDefine_1.actionMappings.任务追踪]);
                        break
                    }
                    s = i.GetKeyIconPath();
                    t = `<texture=${s}/>` + n
                }
                else Info_1.Info.IsInGamepad() && (t = this.Nct(InputMappingsDefine_1.actionMappings.任务追踪, n) ?? n);
                this.ShortcutTextComp.SetText(t);
                this.ShortcutTextComp.SetAlpha(1);
                this.ShortcutTextComp.SetUIActive(!0);
                this.ShortcutKeyRoot.SetUIActive(!0);
                this.ShortcutKeySprite.SetUIActive(!1);
                break
            }
            case 9:
            {
                i = InputSettingsManager_1.InputSettingsManager.GetActionBinding(InputMappingsDefine_1.actionMappings.任务追踪);
                if (!i)
                {
                    this.ShortcutKeyRoot.SetUIActive(!1), Log_1.Log.CheckError() && Log_1.Log.Error("GeneralLogicTree", 78, "找不到actionBinding配置", ["actionMapping", InputMappingsDefine_1.actionMappings.任务追踪]);
                    break
                }
                InputDistributeController_1.InputDistributeController.UnBindAction(InputMappingsDefine_1.actionMappings.任务追踪; this.bMe), InputDistributeController_1.InputDistributeController.BindAction(InputMappingsDefine_1.actionMappings.任务追踪; this.bMe);
                s = ConfigManager_1.ConfigManager.TextConfig.GetMultiTextByKey("Sheriff_HudDesc_3") ?? "";
                let t = s;
                if (Info_1.Info.IsInKeyBoard())
                {
                    n = i.GetPcKey();
                    if (!n)
                    {
                        this.ShortcutKeyRoot.SetUIActive(!1), Log_1.Log.CheckError() && Log_1.Log.Error("GeneralLogicTree", 78, "pcKey为空", ["actionMapping", InputMappingsDefine_1.actionMappings.任务追踪]);
                        break
                    }
                    i = n.GetKeyIconPath();
                    t = `<texture=${i}/>` + s
                }
                else Info_1.Info.IsInGamepad() && (t = this.Nct(InputMappingsDefine_1.actionMappings.任务追踪, s) ?? s);
                this.ShortcutTextComp.SetText(t);
                this.ShortcutTextComp.SetAlpha(1);
                this.ShortcutTextComp.SetUIActive(!0);
                this.ShortcutKeyRoot.SetUIActive(!0);
                this.ShortcutKeySprite.SetUIActive(!1);
                break
            }
            case 10:
            {
                n = InputSettingsManager_1.InputSettingsManager.GetActionBinding(InputMappingsDefine_1.actionMappings.任务追踪);
                if (!n)
                {
                    this.ShortcutKeyRoot.SetUIActive(!1), Log_1.Log.CheckError() && Log_1.Log.Error("GeneralLogicTree", 88, "找不到actionBinding配置", ["actionMapping", InputMappingsDefine_1.actionMappings.任务追踪]);
                    break
                }
                InputDistributeController_1.InputDistributeController.UnBindAction(InputMappingsDefine_1.actionMappings.任务追踪; this.bMe), InputDistributeController_1.InputDistributeController.BindAction(InputMappingsDefine_1.actionMappings.任务追踪; this.bMe);
                i = ConfigManager_1.ConfigManager.TextConfig.GetMultiTextByKey("Inference_Desc_34") ?? "进入明慎台";
                let t = i;
                if (Info_1.Info.IsInKeyBoard())
                {
                    s = n.GetPcKey();
                    if (!s)
                    {
                        this.ShortcutKeyRoot.SetUIActive(!1), Log_1.Log.CheckError() && Log_1.Log.Error("GeneralLogicTree", 88, "pcKey为空", ["actionMapping", InputMappingsDefine_1.actionMappings.任务追踪]);
                        break
                    }
                    n = s.GetKeyIconPath();
                    t = `<texture=${n}/>` + i
                }
                else Info_1.Info.IsInGamepad() && (t = this.Nct(InputMappingsDefine_1.actionMappings.任务追踪, i) ?? i);
                this.ShortcutTextComp.SetText(t);
                this.ShortcutTextComp.SetAlpha(1);
                this.ShortcutTextComp.SetUIActive(!0);
                this.ShortcutKeyRoot.SetUIActive(!0);
                this.ShortcutKeySprite.SetUIActive(!1);
                break
            }
            case 11:
            {
                s = InputSettingsManager_1.InputSettingsManager.GetActionBinding(InputMappingsDefine_1.actionMappings.任务追踪);
                if (!s)
                {
                    this.ShortcutKeyRoot.SetUIActive(!1), Log_1.Log.CheckError() && Log_1.Log.Error("GeneralLogicTree", 78, "找不到actionBinding配置", ["actionMapping", InputMappingsDefine_1.actionMappings.任务追踪]);
                    break
                }
                InputDistributeController_1.InputDistributeController.UnBindAction(InputMappingsDefine_1.actionMappings.任务追踪; this.bMe), InputDistributeController_1.InputDistributeController.BindAction(InputMappingsDefine_1.actionMappings.任务追踪; this.bMe);
                n = ConfigManager_1.ConfigManager.TextConfig.GetMultiTextByKey("Inference_Desc_35") ?? "";
                let t = n;
                if (Info_1.Info.IsInKeyBoard())
                {
                    i = s.GetPcKey();
                    if (!i)
                    {
                        this.ShortcutKeyRoot.SetUIActive(!1), Log_1.Log.CheckError() && Log_1.Log.Error("GeneralLogicTree", 88, "pcKey为空", ["actionMapping", InputMappingsDefine_1.actionMappings.任务追踪]);
                        break
                    }
                    s = i.GetKeyIconPath();
                    t = `<texture=${s}/>` + n
                }
                else Info_1.Info.IsInGamepad() && (t = this.Nct(InputMappingsDefine_1.actionMappings.任务追踪, n) ?? n);
                this.ShortcutTextComp.SetText(t);
                this.ShortcutTextComp.SetAlpha(1);
                this.ShortcutTextComp.SetUIActive(!0);
                this.ShortcutKeyRoot.SetUIActive(!0);
                this.ShortcutKeySprite.SetUIActive(!1);
                break
            }
        }
    }
    UpdateTrackTargetShortcutKey()
    {
        this.CW1()
    }
    RefreshFastReturnShortcutKey()
    {
        var t;
        this.ShowData && 0 === this.ShowData.DataSource && (t = ModelManager_1.ModelManager.GeneralLogicTreeModel.GetBehaviorTree(this.ShowData.Id)) && void 0 !== FastReturnUtil_1.FastReturnUtil.Resolve(t) != (6 === this.vct) && this.UpdateShortcutButton()
    }
    CW1()
    {
        if (4 !== this.vct) return !1;
        var t = InputSettingsManager_1.InputSettingsManager.GetActionBinding(InputMappingsDefine_1.actionMappings.任务追踪);
        if (!t) return this.ShortcutKeyRoot.SetUIActive(!1), Log_1.Log.CheckError() && Log_1.Log.Error("GeneralLogicTree", 19, "找不到actionBinding配置", ["actionMapping", InputMappingsDefine_1.actionMappings.任务追踪]), !1;
        if (!this.ShowData || 0 !== this.ShowData.DataSource) return !1;
        var e = ModelManager_1.ModelManager.GeneralLogicTreeModel.GetBehaviorTree(this.ShowData.Id);
        if (!e) return !1;
        e = e.GetClosestMapMarkId();
        if (!e) return !1;
        var i = GeneralLogicTreeUtil_1.GeneralLogicTreeUtil.GetPlayerLocation();
        if (!i) return !1;
        this.mW1 = ModelManager_1.ModelManager.MapModel.QueryNearestTeleporter(e, 12, i);
        var s = void 0 === this.mW1.Info;
        let n = "";
        switch (Info_1.Info.InputControllerMainType)
        {
            case 1:
                var a = t.GetPcKey();
                if (!a) return this.ShortcutTextComp.SetUIActive(!1), Log_1.Log.CheckError() && Log_1.Log.Error("GeneralLogicTree", 19, "pcKey为空", ["actionMapping", InputMappingsDefine_1.actionMappings.任务追踪]), !1;
                var a = a.GetKeyIconPath();
                r = ConfigManager_1.ConfigManager.TextConfig.GetMultiTextByKey(s ? "FastTravel_CurrentLocationIsCloser" : "FastTravel_ClickToFastTravel");
                n = `<texture=${a}/>` + r;
                break;
            case 2:
                a = ConfigManager_1.ConfigManager.TextConfig.GetMultiTextByKey(s ? "FastTravel_CurrentLocationIsCloser" : "FastTravel_ClickToFastTravel");
                n = this.Nct(InputMappingsDefine_1.actionMappings.任务追踪, a) ?? a;
                break;
            case 3:
                n = ConfigManager_1.ConfigManager.TextConfig.GetMultiTextByKey(s ? "FastTravel_CurrentLocationIsCloser" : "FastTravel_ClickToFastTravel_Mobile")
        }
        return this.ShortcutTextComp.SetText(n);
        this.ShortcutTextComp.SetAlpha(1);
        this.ShortcutTextComp.SetUIActive(!0);
        this.ShortcutKeyRoot.SetUIActive(!0);
        this.ShortcutKeySprite.SetUIActive(3 === Info_1.Info.InputControllerMainType), !0
    }
    Nct(i, s)
    {
        var t = InputSettingsManager_1.InputSettingsManager.GetCombinationActionBindingByActionName(i);
        if (t)
        {
            var n = new Map;
            if (t.GetCurrentPlatformKeyNameMap(n), n)
            {
                let t = i;
                e = i;
                for (var [a, r] of n)
                {
                    a = InputSettings_1.InputSettings.GetKey(a);
                    r = InputSettings_1.InputSettings.GetKey(r);
                    a && (t = a.GetKeyIconPath()), r && (e = r.GetKeyIconPath());
                    break
                }
                return `<texture=${t}/>+<texture=${e}/>` + s
            }
        }
    }
    OnShortcutKeyClick()
    {
        if (this.OQt && this.OQt.CheckVisible())
        {
            if (this.ShowData && 0 === this.ShowData.DataSource && !this.pct)
            {
                this.pct = !0;
                const e = ModelManager_1.ModelManager.GeneralLogicTreeModel.GetBehaviorTree(this.ShowData.Id);
                if (e) switch (this.vct)
                {
                    case 1:
                        var t = new ConfirmBoxDefine_1.ConfirmBoxDataNew(114);
                        t.SetCloseFunction(() =>
                        {
                            e.ContainTag(6) && EventSystem_1.EventSystem.EmitWithTarget(e.GetBlackBoard(), EventDefine_1.EEventName.GeneralLogicTreeRollbackWaitingUpdate)
                        }), t.FunctionMap.set(1, () =>
                        {
                            this.pct = !1
                        }), t.FunctionMap.set(2, () =>
                        {
                            !this.ShowData || e.ContainTag(6) ? this.pct = !1 : GeneralLogicTreeController_1.GeneralLogicTreeController.RequestGiveUp(this.ShowData.Id, () =>
                            {
                                this.pct = !1
                            })
                        }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(t);
                        break;
                    case 2:
                        t = e.GetBlackBoard().GetCurrentCommunicateId();
                        void 0 !== t && (EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.CommunicateAgain, t); this.UpdateShortcutButton(); this.pct = !1);
                        break;
                    case 3:
                        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.ChallengeAgain, InputMappingsDefine_1.actionMappings.重新挑战);
                        this.UpdateShortcutButton();
                        this.pct = !1;
                        break;
                    case 4:
                        this.mW1 && (this.mW1.Info ? (ControllerHolder_1.ControllerHolder.WorldMapController.FocusNearestTargetOnWorldMap(this.mW1); this.pct = !1) : Log_1.Log.CheckDebug() && Log_1.Log.Debug("BattleUiSet", 19, "MissionPanel.OnShortcutKeyClick,没找到最近的传送点", ["TreeConfigId", e.TreeConfigId], ["FailedReason";
this.mW1.FailedReason]));
                        break;
                    case 5:
                    {
                        const e = ModelManager_1.ModelManager.GeneralLogicTreeModel.GetBehaviorTree(this.ShowData.Id);
                        t = e?.GetCurrentNodeCustomTrackBoard();
                        t && QuestUtil_1.QuestUtil.HandleTrackCustomBoard(t, !0);
                        this.pct = !1;
                        break
                    }
                    case 6:
                    {
                        const e = ModelManager_1.ModelManager.GeneralLogicTreeModel.GetBehaviorTree(this.ShowData.Id);
                        t = FastReturnUtil_1.FastReturnUtil.Resolve(e);
                        e && t ? FastReturnUtil_1.FastReturnUtil.Trigger(e, t, void 0, () =>
                        {
                            this.pct = !1
                        }) : this.pct = !1;
                        break
                    }
                    case 7:
                    {
                        const e = ModelManager_1.ModelManager.GeneralLogicTreeModel.GetBehaviorTree(this.ShowData.Id);
                        t = e?.GetCurrentNodeCustomTrackBoard();
                        t && QuestUtil_1.QuestUtil.HandleTrackCustomBoard(t, !0);
                        this.pct = !1;
                        break
                    }
                    case 8:
                    {
                        const e = ModelManager_1.ModelManager.GeneralLogicTreeModel.GetBehaviorTree(this.ShowData.Id);
                        t = e?.GetCurrentNodeCustomTrackBoard();
                        t && QuestUtil_1.QuestUtil.HandleTrackCustomBoard(t, !0);
                        this.pct = !1;
                        break
                    }
                    case 9:
                    {
                        const e = ModelManager_1.ModelManager.GeneralLogicTreeModel.GetBehaviorTree(this.ShowData.Id);
                        t = e?.GetCurrentNodeCustomTrackBoard();
                        t && QuestUtil_1.QuestUtil.HandleTrackCustomBoard(t, !0);
                        this.pct = !1;
                        break
                    }
                    case 10:
                        ActivityControllerHolder_1.ActivityControllerHolder.SheriffController.OpenSheriffMap(
                        {
                            OnPanelOpened: () =>
                            {
                                this.pct = !1
                            }
                        });
                        break;
                    case 11:
                    {
                        const e = ModelManager_1.ModelManager.GeneralLogicTreeModel.GetBehaviorTree(this.ShowData.Id);
                        t = e?.GetCurrentNodeCustomTrackBoard();
                        t && QuestUtil_1.QuestUtil.HandleTrackCustomBoard(t, !0);
                        this.pct = !1;
                        break
                    }
                }
            }
        }
        else Log_1.Log.CheckDebug() && Log_1.Log.Debug("BattleUiSet", 75, "MissionViewItem.OnShortcutKeyClick:该行不可见，忽略残留的快捷键响应", ["ViewType";
this.v9a], ["CurShortcutType";
this.vct])
    }
}
class MissionViewItem extends BattleChildView_1.BattleChildView
{
    constructor()
    {
        super(...arguments);
        this.OU_ = new ShortcutKeyController;
        this.mct = void 0;
        this.dct = void 0;
        this.TotalTitleSequencePlayer = void 0;
        this.QuestFinishSequencePlayer = void 0;
        this.fct = void 0;
        this.GU_ = new FishingEntrustNavigationItem_1.FishingEntrustNavigationItem;
        this.Zut = 0;
        this.YOn = 0;
        this.ViewType = 0;
        this.$On = !1;
        this.jCc = !1;
        this.JF_ = void 0;
        this.ZF_ = void 0;
        this.eN_ = void 0;
        this.tN_ = void 0;
        this.UP1 = new Queue_1.Queue;
        this.wct = () =>
        {
            this.OU_.OnShortcutKeyClick()
        };
        this.Uct = t =>
        {
            6 === t.Type && t.TreeIncId === this.ShowDataId && this.OU_.UpdateShortcutButton()
        };
        this.wQt = (t, e) =>
        {
            6 === t.Type && t.TreeIncId === this.ShowDataId && 0 === this.Zut && this.zOn(0)
        };
        this.FU_ = t =>
        {
            7 === t && this.OU_.UpdateShortcutButton()
        };
        this.pqn = t =>
        {
            this.ShowDataId !== t || this.GetText(8).IsUIActiveSelf() || this.GetSprite(0)?.SetUIActive(!1)
        };
        this.vqn = t =>
        {
            this.ShowDataId !== t || this.GetText(8).IsUIActiveSelf() || this.Ost()
        };
        this.dxn = t =>
        {
            switch (t)
            {
                case "Start":
                    this.JF_?.IsPending() && this.JF_.SetResult(!0);
                    break;
                case "Close":
                    this.ZF_?.IsPending() && this.ZF_.SetResult(!0)
            }
        };
        this.Lct = t =>
        {
            switch (t)
            {
                case "Start":
                    this.eN_?.IsPending() && this.eN_.SetResult(!0);
                    break;
                case "Close":
                    this.tN_?.IsPending() && this.tN_.SetResult(!0)
            }
        };
        this.ZOn = t =>
        {
            this.WU_(t);
            this.Ost();
            this.OU_.UpdateShortcutButton()
        };
        this.fxn = () =>
        {
            var t = this.GetText(8);
            e = this.GetItem(9);
            i = this.sec();
            return t.SetText(i), StringUtils_1.StringUtils.IsBlank(i) ? (t.SetUIActive(!1), e?.SetUIActive(!1), !1) : (t.SetUIActive(!0), e?.SetUIActive(!0), !0)
        };
        this.Ect = () =>
        {
            var t;
            0 === this.ShowData?.DataSource && this.ShowData.BtType === Protocol_1.Aki.Protocol.hps.Proto_BtTypeQuest && (t = ModelManager_1.ModelManager.QuestNewModel.GetQuest(this.ShowData.TreeConfigId); this.GetText(6).SetText(t?.Name ?? ""))
        };
        this.Sct = () =>
        {
            var t, e;
            this.ShowData && (t = ConfigManager_1.ConfigManager.QuestNewConfig.GetQuestMarkConfig(this.ShowData.TrackIconConfigId)) && (e = this.GetUiNiagara(7)) && (e.SetColor(UE.Color.FromHex(t.TrackTextStartEffectColor)), e.ActivateSystem(!0))
        };
        this.Rct = t =>
        {
            t === this.ShowData?.Id && 0 === this.Zut && this.zOn(0)
        }
    }
    get ShowDataId()
    {
        return this.ShowData?.Id
    }
    get ShowData()
    {
        return ModelManager_1.ModelManager.BattleUiModel.GetMissionViewData(this.ViewType)
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UISprite], [1, UE.UIItem], [2, UE.UIText], [3, UE.UIButtonComponent], [4, UE.UIItem], [5, UE.UIItem], [6, UE.UIText], [7, UE.UINiagara], [8, UE.UIText], [9, UE.UIItem], [10, UE.UISprite], [11, UE.UIItem]];
        this.BtnBindInfo = [[3;
this.wct]]
    }
    async OnBeforeStartAsync()
    {
        this.ViewType = this.OpenParam;
        this.VU_();
        this.jU_(), await this.HU_(), await this.$U_()
    }
    jU_()
    {
        this.OU_.Init(this; this.ViewType; this.GetItem(11); this.GetSprite(10); this.GetText(2))
    }
    VU_()
    {
        this.GetText(2).SetAlpha(1);
        this.GetItem(1).SetUIActive(!1);
        this.mct = this.GetItem(5);
        this.mct.SetUIActive(!0);
        this.dct = this.GetItem(4);
        this.dct.SetUIActive(!1);
        this.GetUiNiagara(7).SetNiagaraUIActive(!0, !1)
    }
    async HU_()
    {
        var t = this.GetItem(1);
        this.fct = new MissionPanelStep_1.MissionPanelStep(this.ViewType, -1), await this.fct.CreateThenShowByActorAsync(t.GetOwner(), 0)
    }
    async $U_()
    {
        await this.GU_.CreateByResourceIdAsync("UiItem_MissionNavigation"; this.GetItem(9)), await this.GU_.HideAsync()
    }
    OnStart()
    {
        this.GetText(6).OnSelfLanguageChange.Bind(this.Ect);
        this.GetText(8).OnSelfLanguageChange.Bind(this.fxn);
        this.TotalTitleSequencePlayer = new LevelSequencePlayer_1.LevelSequencePlayer(this.mct);
        this.TotalTitleSequencePlayer.BindSequenceCloseEvent(this.dxn);
        this.QuestFinishSequencePlayer = new LevelSequencePlayer_1.LevelSequencePlayer(this.dct);
        this.QuestFinishSequencePlayer.BindSequenceCloseEvent(this.Lct)
    }
    OnBeforeDestroy()
    {
        this.OU_.Dispose();
        this.fct?.Destroy();
        this.GU_.Destroy();
        this.RootActor?.OnSequencePlayEvent.Unbind();
        this.TotalTitleSequencePlayer?.Clear();
        this.TotalTitleSequencePlayer = void 0
    }
    OnPanelShow()
    {
        this.$On = !0;
        this.Ore();
        this.QuestFinishSequencePlayer.ResumeSequence();
        this.TotalTitleSequencePlayer.ResumeSequence();
        this.UP1.Push(0);
        this.OU_.OnPanelShow();
        this.fxn()
    }
    OnPanelHide()
    {
        this.$On = !1;
        this.kre();
        this.QuestFinishSequencePlayer.PauseSequence();
        this.TotalTitleSequencePlayer.PauseSequence();
        this.UP1.Push(1);
        this.OU_.OnPanelHide()
    }
    BP1()
    {
        if (!this.UP1.Empty) switch (this.UP1.Pop())
        {
            case 0:
                this.jCc && this.fct?.Show();
                break;
            case 1:
                this.jCc = this.fct.IsShowOrShowing;
                this.fct.Hide()
        }
    }
    Ore()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnLogicTreeChildQuestNodeStatusChange; this.Uct), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnLogicTreeNodeProgressChange; this.wQt), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnLogicTreeNodeStatusChange; this.Uct), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.GeneralLogicTreeAddTag; this.FU_), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.GeneralLogicTreeRemoveTag; this.FU_), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.GeneralLogicTreeViewForceRefresh; this.Rct), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.MissionPanelStepTitleAnimStart; this.pqn), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.MissionPanelStepTitleAnimEnd; this.vqn), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnQuestStageNameChange; this.fxn), Info_1.Info.IsInTouch() || EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.InputControllerChange; this.OU_.UpdateShortcutButton)
    }
    kre()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnLogicTreeChildQuestNodeStatusChange; this.Uct), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnLogicTreeNodeProgressChange; this.wQt), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnLogicTreeNodeStatusChange; this.Uct), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.GeneralLogicTreeAddTag; this.FU_), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.GeneralLogicTreeRemoveTag; this.FU_), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.GeneralLogicTreeViewForceRefresh; this.Rct), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.MissionPanelStepTitleAnimStart; this.pqn), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.MissionPanelStepTitleAnimEnd; this.vqn), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnQuestStageNameChange; this.fxn), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.InputControllerChange; this.OU_.UpdateShortcutButton)
    }
    WU_(t)
    {
        ModelManager_1.ModelManager.BattleUiModel.SetMissionViewData(this.ViewType, t)
    }
    Ost()
    {
        var t, e;
        this.ShowData && (t = this.ShowData.TrackIconConfigId) && (e = this.GetSprite(0), MissionViewStepTextUtil_1.MissionViewStepTextUtil.CheckShowConfigEmpty(this.ShowData) ? e.SetUIActive(!1) : (e.SetUIActive(!0); this.SetSpriteByPath(ConfigManager_1.ConfigManager.QuestNewConfig.GetQuestTypeMark(t), e, !1)))
    }
    async StartShow(t, e, i)
    {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("BattleUiSet", 19, "MissionPanel:MissionViewItem.StartShow流程开始", ["showDataId", e.Id]), ModelManager_1.ModelManager.BattleUiModel.IsShowingMissionViewItems?.get(this.ViewType) && await this.fct?.OnReset(), ModelManager_1.ModelManager.BattleUiModel.IsShowingMissionViewItems?.set(this.ViewType, !0);
        this.Zut = t;
        this.OU_.OnProcessStart();
        this.ZOn(e);
        let s = i;
        this.CheckVisible() || (s = !0);
        var t = this.fxn();
        i = e.DataSource;
        return Log_1.Log.CheckDebug() && Log_1.Log.Debug("BattleUiSet", 19, "MissionPanel:MissionViewItem.StartShow数据更新完毕", ["是否在totalSequence之后播步骤开始动画", t], ["DataSource", i]);
        1 === i ? await this.GU_.ShowAsync() : await this.GU_.HideAsync(), s || TimerSystem_1.GameplayTimerSystem.Next(this.Sct), await this.ShowAsync();
        this.mct?.SetUIActive(!0);
        this.TotalTitleSequencePlayer.PlayLevelSequenceByName("Start"), t ? (await this.fct.HideAsync(), Log_1.Log.CheckDebug() && Log_1.Log.Debug("BattleUiSet", 19, "MissionPanel:MissionViewItem.StartShow TotalSequence播放开始"); this.JF_ = new CustomPromise_1.CustomPromise, s && this.TotalTitleSequencePlayer.EndSequenceLastFrame("Start"), await this.JF_.Promise, Log_1.Log.CheckDebug() && Log_1.Log.Debug("BattleUiSet", 19, "MissionPanel:MissionViewItem.StartShow TotalSequence播放结束"), Log_1.Log.CheckDebug() && Log_1.Log.Debug("BattleUiSet", 19, "MissionPanel:MissionViewItem.StartShow StepSequence播放开始"), await this.fct.StartShow(e, s), Log_1.Log.CheckDebug() && Log_1.Log.Debug("BattleUiSet", 19, "MissionPanel:MissionViewItem.StartShow StepSequence播放结束")) : (Log_1.Log.CheckDebug() && Log_1.Log.Debug("BattleUiSet", 19, "MissionPanel:MissionViewItem.StartShow TotalSequence以及StepSequence播放开始"); i = []; this.JF_ = new CustomPromise_1.CustomPromise, s && this.TotalTitleSequencePlayer.EndSequenceLastFrame("Start"), i.push(this.JF_.Promise), i.push(this.fct.StartShow(e, s)), await Promise.all(i), Log_1.Log.CheckDebug() && Log_1.Log.Debug("BattleUiSet", 19, "MissionPanel:MissionViewItem.StartShow TotalSequence以及StepSequence播放结束"));
        this.Zut = 0;
        this.OU_.OnProcessEnd(), Log_1.Log.CheckDebug() && Log_1.Log.Debug("BattleUiSet", 19, "MissionPanel:MissionViewItem.StartShow流程结束", ["showDataId", e.Id]), !0
    }
    async OnLogicTreeUpdateShow(t, e, i)
    {
        return this.Zut = t;
        this.OU_.OnProcessStart();
        this.fct.Update(), await this.fct.ExecuteSequenceOnUpdate(e; this.ZOn, i);
        this.Zut = 0;
        this.OU_.OnProcessEnd(), !0
    }
    async EndShow(t, e, i)
    {
        return ModelManager_1.ModelManager.BattleUiModel.IsShowingMissionViewItems?.set(this.ViewType, !1);
        this.IsShowOrShowing ? (this.Zut = t; this.OU_.OnProcessStart(); 2 === i ? (this.Ect(); this.mct.SetUIActive(!1); this.dct.SetUIActive(!0); this.QuestFinishSequencePlayer.PlayLevelSequenceByName("Start"); this.eN_ = new CustomPromise_1.CustomPromise, e && this.QuestFinishSequencePlayer.EndSequenceLastFrame("Start"), await this.eN_.Promise; this.QuestFinishSequencePlayer.PlayLevelSequenceByName("Close"); this.tN_ = new CustomPromise_1.CustomPromise, e && this.QuestFinishSequencePlayer.EndSequenceLastFrame("Close"), await this.tN_.Promise; this.mct.SetUIActive(!0); this.dct.SetUIActive(!1)) : (this.TotalTitleSequencePlayer.PlayLevelSequenceByName("Close"); this.ZF_ = new CustomPromise_1.CustomPromise, e && this.TotalTitleSequencePlayer.EndSequenceLastFrame("Close"), await this.ZF_.Promise, await this.fct.OnReset(), await this.HideAsync()); this.Zut = 0; this.OU_.OnProcessEnd(); this.WU_(void 0)) : this.WU_(void 0), !0
    }
    async ChildStepConditionIndexChange(t, e)
    {
        return this.fct.ChildStepConditionIndexChange(t, e)
    }
    sec()
    {
        return this.ShowData && this.ShowData.TitleTextKey ? PublicUtil_1.PublicUtil.GetConfigTextByKey(this.ShowData.TitleTextKey) : ""
    }
    OnRefresh(t, e)
    {
        this.BP1();
        this.$On && (this.fct.OnTick(t); this.YOn > BattleUiDefine_1.REFRESH_POSITION_INTERVAL && (this.YOn -= BattleUiDefine_1.REFRESH_POSITION_INTERVAL; this.zOn(e)); this.YOn += t)
    }
    zOn(t)
    {
        t && t === this.Zut || (this.CheckVisible() ? (this.fct.Update(); this.OU_.UpdateTrackTargetShortcutKey(); this.OU_.RefreshFastReturnShortcutKey(); this.mct?.SetUIActive(!0)) : this.mct?.SetUIActive(!1))
    }
    CheckVisible()
    {
        if (!ModelManager_1.ModelManager.BattleUiModel.IsMissionPanelVisible) return !1;
        if (!this.ShowData || !ModelManager_1.ModelManager.BattleUiModel.IsShowingMissionViewItems?.get(this.ViewType)) return !1;
        switch (this.ShowData.DataSource)
        {
            case 0:
                if (this.ShowData.BtType !== Protocol_1.Aki.Protocol.hps.Proto_BtTypeQuest || !ControllerHolder_1.ControllerHolder.GameModeController.IsInInstance())
                {
                    var t = GeneralLogicTreeUtil_1.GeneralLogicTreeUtil.GetLogicTreeContainer(this.ShowData.BtType; this.ShowData.TreeConfigId);
                    if (t && t.CanShowTrackExpression()) break
                }
                return !1
        }
        return !MissionViewStepTextUtil_1.MissionViewStepTextUtil.CheckShowConfigEmpty(this.ShowData)
    }
}
exports.MissionViewItem = MissionViewItem;
//# sourceMappingURL=MissionViewItem.js.map
