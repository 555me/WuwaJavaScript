"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.LevelEventPrompt = void 0;
const MultiTextLang_1 = require("../../../Core/Define/ConfigQuery/MultiTextLang");
GameplayViewDefine_1 = require("../../../Game/Module/LevelPlay/GameplayView/GameplayViewDefine");
SheriffArrestPopupView_1 = require("../../../Game/Module/Sheriff/View/SheriffArrestPopupView");
SheriffStartTrackPopupView_1 = require("../../../Game/Module/Sheriff/View/SheriffStartTrackPopupView");
IAction_1 = require("../../../UniverseEditor/Interface/IAction");
EventDefine_1 = require("../../Common/Event/EventDefine");
EventSystem_1 = require("../../Common/Event/EventSystem");
PublicUtil_1 = require("../../Common/PublicUtil");
ConfigManager_1 = require("../../Manager/ConfigManager");
ControllerHolder_1 = require("../../Manager/ControllerHolder");
ModelManager_1 = require("../../Manager/ModelManager");
ActivityControllerHolder_1 = require("../../Module/Activity/ActivityControllerHolder");
TaskEndTipsView_1 = require("../../Module/GenericPrompt/View/TaskEndTipsView");
LguiUtil_1 = require("../../Module/Util/LguiUtil");
UiManager_1 = require("../../Ui/UiManager");
LevelGamePlayUtils_1 = require("../LevelGamePlayUtils");
LevelGeneralBase_1 = require("../LevelGeneralBase");
class LevelEventPrompt extends LevelGeneralBase_1.LevelEventBase
{
    ExecuteNew(e, t)
    {
        var n = e;
        if (n)
        {
            if (3 === t.Type)
            {
                var i = t;
                i = ModelManager_1.ModelManager.LevelPlayModel.GetLevelPlayConfig(i.LevelPlayId);
                if (i && "Hang" === i.OnlineType && ModelManager_1.ModelManager.GameModeModel.IsMulti) return
            }
            var l = n.TipOption;
            if (l)
            {
                let e = void 0;
                i = void 0;
                r = 0;
                a = void 0;
                o = void 0;
                switch (l.Type)
                {
                    case IAction_1.ECommonTipType.TipId:
                        a = l.Id;
                        r = ConfigManager_1.ConfigManager.GenericPromptConfig.GetPromptInfo(a).TypeId;
                        e = MultiTextLang_1.configMultiTextLang.GetLocalTextNew(ConfigManager_1.ConfigManager.GenericPromptConfig.GetPromptInfo(a).TipsText);
                        break;
                    case IAction_1.ECommonTipType.ChallengeFail:
                        e = l.TidMainText;
                        r = 4;
                        break;
                    case IAction_1.ECommonTipType.ChallengeCondition:
                        e = l.TidMainText;
                        i = l.TidSubText;
                        r = 0;
                        break;
                    case IAction_1.ECommonTipType.ChallengeSuccess:
                        e = l.TidMainText;
                        r = 3;
                        break;
                    case IAction_1.ECommonTipType.GeneralFloatingTip:
                        e = l.TidMainText;
                        r = 9;
                        break;
                    case IAction_1.ECommonTipType.MissionComplete:
                        e = l.TidMainText;
                        i = l.TidSubText;
                        r = 7;
                        break;
                    case IAction_1.ECommonTipType.MissionCompleteNew:
                        var _ = l;
                        c = new TaskEndTipsView_1.TaskEndTipsViewData;
                        return c.QuestType = _.QuestType;
                        c.TipTextKey = _.TipTextKey;
                        c.Duration = n.Duration, void UiManager_1.UiManager.OpenView("TaskEndTips", c);
                    case IAction_1.ECommonTipType.ReachChallenge:
                        e = l.TidMainText;
                        r = 5;
                        break;
                    case IAction_1.ECommonTipType.TriggerDelegation:
                        e = l.TidMainText;
                        i = l.TidSubText;
                        r = 6;
                        break;
                    case IAction_1.ECommonTipType.PrepareCountdown:
                        r = 13;
                        break;
                    case IAction_1.ECommonTipType.EnterInRange:
                        _ = l.TidText;
                        return _ ? ((c = new GameplayViewDefine_1.GameplayEnterViewData).InfoId = "GameplayEnter"; c.TitleId = _, void UiManager_1.UiManager.OpenView("GameplayEnterView", c)) : void 0;
                    case IAction_1.ECommonTipType.FirstComplete:
                        _ = l.TidText;
                        return _ ? ((c = new GameplayViewDefine_1.GameplayFirstPassViewData).InfoId = "GameplayFirstPass"; c.TitleId = _, void UiManager_1.UiManager.OpenView("GameplayFirstPassView", c)) : void 0;
                    case IAction_1.ECommonTipType.RemainStarWarning:
                        r = 18;
                        _ = l.WarningText;
                        o = new LguiUtil_1.TableTextArgNew(_);
                        break;
                    case IAction_1.ECommonTipType.DreamlessWarning:
                        r = 20;
                        c = l.WarningText;
                        o = new LguiUtil_1.TableTextArgNew(c);
                        break;
                    case IAction_1.ECommonTipType.PunishReport:
                        _ = l;
                        return void UiManager_1.UiManager.OpenView("PunishReportView", _);
                    case IAction_1.ECommonTipType.GreatSwordChallenge:
                        c = l;
                        return void UiManager_1.UiManager.OpenView("GreatSwordOpenTipsView", c);
                    case IAction_1.ECommonTipType.WhiteCatWarning:
                        r = 22;
                        _ = l.WarningText;
                        o = new LguiUtil_1.TableTextArgNew(_);
                        break;
                    case IAction_1.ECommonTipType.BlackCatWarning:
                        r = 23;
                        c = l.WarningText;
                        o = new LguiUtil_1.TableTextArgNew(c);
                        break;
                    case IAction_1.ECommonTipType.SlashAndTowerTip:
                        _ = l.WarningText;
                        return void EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.ShipTowerBattleTip, _);
                    case IAction_1.ECommonTipType.BadBuKingChallengeTip:
                        c = l.WarningText;
                        return void EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.ShowBadDangoTip, c);
                    case IAction_1.ECommonTipType.MoraleAreaTip:
                        _ = {
                            AreaId: l.AreaType
                        };
                        c = "MoraleUi3_2" === l.UiType ? 38 : 31;
                        return void ControllerHolder_1.ControllerHolder.GenericPromptController.ShowPromptByItsType(c, void 0, void 0, [PublicUtil_1.PublicUtil.GetConfigTextByKey(l.TidAreaNameText)], [PublicUtil_1.PublicUtil.GetConfigTextByKey(l.TidRecommendText)], void 0, void 0, _);
                    case IAction_1.ECommonTipType.NightmareLord:
                        r = 32;
                        e = l.TidMainText;
                        i = l.TidSubText;
                        break;
                    case IAction_1.ECommonTipType.NightmareSpawnPoint:
                        r = 33;
                        e = l.TidMainText;
                        i = l.TidSubText;
                        break;
                    case IAction_1.ECommonTipType.VisionSettlement:
                    case IAction_1.ECommonTipType.VisionSettlementHard:
                        r = 37;
                        e = l.TidMainText;
                        i = l.TidSubText;
                        c = l.Type === IAction_1.ECommonTipType.VisionSettlementHard;
                        _ = {
                            IsHard: c
                        };
                        return e = e && PublicUtil_1.PublicUtil.GetConfigTextByKey(e);
                        i = i && PublicUtil_1.PublicUtil.GetConfigTextByKey(i), void ControllerHolder_1.ControllerHolder.GenericPromptController.ShowPromptByItsType(r, o, void 0, [e], [i], a, void 0, _, n.Duration, !1, n.Token);
                    case IAction_1.ECommonTipType.PhotographicTip:
                        return e = l.MainText, void ActivityControllerHolder_1.ActivityControllerHolder.FightPhotoController?.ShowFightPhotoTips(e);
                    case IAction_1.ECommonTipType.SheriffStartTrack:
                        c = l;
                        _ = new SheriffStartTrackPopupView_1.SheriffStartTrackPopupViewData;
                        return _.AnomalyId = c.AnomalyId, void ControllerHolder_1.ControllerHolder.HudOnlyPopupController.Push(
                        {
                            ViewName: "SheriffStartTrackPopupView",
                            ViewParam: _,
                            DedupKey: "SheriffStartTrack_" + c.AnomalyId
                        });
                    case IAction_1.ECommonTipType.SheriffCriminalArrested:
                        _ = l;
                        c = new SheriffArrestPopupView_1.SheriffArrestPopupViewData;
                        return c.CriminalId = _.Id, void ControllerHolder_1.ControllerHolder.HudOnlyPopupController.Push(
                        {
                            ViewName: "SheriffArrestPopupView",
                            ViewParam: c,
                            DedupKey: "SheriffArrest_" + _.Id
                        });
                    case IAction_1.ECommonTipType.SheriffCashSettlement:
                        c = l;
                        _ = (e = c.TidMainText; i = c.TidSubText; o = new LguiUtil_1.TableTextArgNew(e), LevelGamePlayUtils_1.LevelGamePlayUtils.GetVarValue(c.VarRef, t));
                        c = new LguiUtil_1.TableTextArgNew(i, _);
                        return void ControllerHolder_1.ControllerHolder.GenericPromptController.ShowPromptByItsType(39, o, c, void 0, [_], a, void 0, void 0, n.Duration, !1, n.Token);
                    default:
                        return
                }
                e = e && PublicUtil_1.PublicUtil.GetConfigTextByKey(e);
                i = i && PublicUtil_1.PublicUtil.GetConfigTextByKey(i), ControllerHolder_1.ControllerHolder.GenericPromptController.ShowPromptByItsType(r, o, void 0, [e], [i], a, void 0, void 0, n.Duration, !1, n.Token)
            }
            else i = e.GeneralTextId;
            e = ConfigManager_1.ConfigManager.GenericPromptConfig.GetPromptInfo(i).TypeId, ControllerHolder_1.ControllerHolder.GenericPromptController.ShowPromptByItsType(e, void 0, void 0, void 0, void 0, i)
        }
    }
}
exports.LevelEventPrompt = LevelEventPrompt;
//# sourceMappingURL=LevelEventPrompt.js.map
