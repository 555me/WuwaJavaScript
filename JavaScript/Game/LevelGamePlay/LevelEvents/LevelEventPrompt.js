"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.LevelEventPrompt = void 0;
const MultiTextLang_1 = require("../../../Core/Define/ConfigQuery/MultiTextLang");
GameplayViewDefine_1 = require("../../../Game/Module/LevelPlay/GameplayView/GameplayViewDefine");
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
LevelGeneralBase_1 = require("../LevelGeneralBase");
class LevelEventPrompt extends LevelGeneralBase_1.LevelEventBase
{

    ExecuteNew(e, i)
    {

        var o = e;
        if (o)
        {

            if (3 === i.Type)
            {

                i = ModelManager_1.ModelManager.LevelPlayModel.GetLevelPlayConfig(i.LevelPlayId);
                if (i && "Hang" === i.OnlineType && ModelManager_1.ModelManager.GameModeModel.IsMulti) return
            }
            var t = o.TipOption;
            if (t)
            {

                let e = void 0;
                i = void 0;
                r = 0;
                a = void 0;
                n = void 0;
                switch (t.Type)
                {

                    case IAction_1.ECommonTipType.TipId:
                        a = t.Id;
                        r = ConfigManager_1.ConfigManager.GenericPromptConfig.GetPromptInfo(a).TypeId;
                        e = MultiTextLang_1.configMultiTextLang.GetLocalTextNew(ConfigManager_1.ConfigManager.GenericPromptConfig.GetPromptInfo(a).TipsText);
                        break;
                    case IAction_1.ECommonTipType.ChallengeFail:
                        e = t.TidMainText;
                        r = 4;
                        break;
                    case IAction_1.ECommonTipType.ChallengeCondition:
                        e = t.TidMainText;
                        i = t.TidSubText;
                        r = 0;
                        break;
                    case IAction_1.ECommonTipType.ChallengeSuccess:
                        e = t.TidMainText;
                        r = 3;
                        break;
                    case IAction_1.ECommonTipType.GeneralFloatingTip:
                        e = t.TidMainText;
                        r = 9;
                        break;
                    case IAction_1.ECommonTipType.MissionComplete:
                        e = t.TidMainText;
                        i = t.TidSubText;
                        r = 7;
                        break;
                    case IAction_1.ECommonTipType.MissionCompleteNew:
                        var l = t;
                        _ = new TaskEndTipsView_1.TaskEndTipsViewData;
                        return _.QuestType = l.QuestType;
                        _.TipTextKey = l.TipTextKey;
                        _.Duration = o.Duration, void UiManager_1.UiManager.OpenView("TaskEndTips", _);
                    case IAction_1.ECommonTipType.ReachChallenge:
                        e = t.TidMainText;
                        r = 5;
                        break;
                    case IAction_1.ECommonTipType.TriggerDelegation:
                        e = t.TidMainText;
                        i = t.TidSubText;
                        r = 6;
                        break;
                    case IAction_1.ECommonTipType.PrepareCountdown:
                        r = 13;
                        break;
                    case IAction_1.ECommonTipType.EnterInRange:
                        l = t.TidText;
                        return l ? ((_ = new GameplayViewDefine_1.GameplayEnterViewData).InfoId = "GameplayEnter"; _.TitleId = l, void UiManager_1.UiManager.OpenView("GameplayEnterView", _)) : void 0;
                    case IAction_1.ECommonTipType.FirstComplete:
                        l = t.TidText;
                        return l ? ((_ = new GameplayViewDefine_1.GameplayFirstPassViewData).InfoId = "GameplayFirstPass"; _.TitleId = l, void UiManager_1.UiManager.OpenView("GameplayFirstPassView", _)) : void 0;
                    case IAction_1.ECommonTipType.RemainStarWarning:
                        r = 18;
                        l = t.WarningText;
                        n = new LguiUtil_1.TableTextArgNew(l);
                        break;
                    case IAction_1.ECommonTipType.DreamlessWarning:
                        r = 20;
                        _ = t.WarningText;
                        n = new LguiUtil_1.TableTextArgNew(_);
                        break;
                    case IAction_1.ECommonTipType.PunishReport:
                        l = t;
                        return void UiManager_1.UiManager.OpenView("PunishReportView", l);
                    case IAction_1.ECommonTipType.GreatSwordChallenge:
                        _ = t;
                        return void UiManager_1.UiManager.OpenView("GreatSwordOpenTipsView", _);
                    case IAction_1.ECommonTipType.WhiteCatWarning:
                        r = 22;
                        l = t.WarningText;
                        n = new LguiUtil_1.TableTextArgNew(l);
                        break;
                    case IAction_1.ECommonTipType.BlackCatWarning:
                        r = 23;
                        _ = t.WarningText;
                        n = new LguiUtil_1.TableTextArgNew(_);
                        break;
                    case IAction_1.ECommonTipType.SlashAndTowerTip:
                        l = t.WarningText;
                        return void EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.ShipTowerBattleTip, l);
                    case IAction_1.ECommonTipType.BadBuKingChallengeTip:
                        _ = t.WarningText;
                        return void EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.ShowBadDangoTip, _);
                    case IAction_1.ECommonTipType.MoraleAreaTip:
                        l = {

                            AreaId: t.AreaType
                        };
                        _ = "MoraleUi3_2" === t.UiType ? 38 : 31;
                        return void ControllerHolder_1.ControllerHolder.GenericPromptController.ShowPromptByItsType(_, void 0, void 0, [PublicUtil_1.PublicUtil.GetConfigTextByKey(t.TidAreaNameText)], [PublicUtil_1.PublicUtil.GetConfigTextByKey(t.TidRecommendText)], void 0, void 0, l);
                    case IAction_1.ECommonTipType.NightmareLord:
                        r = 32;
                        e = t.TidMainText;
                        i = t.TidSubText;
                        break;
                    case IAction_1.ECommonTipType.NightmareSpawnPoint:
                        r = 33;
                        e = t.TidMainText;
                        i = t.TidSubText;
                        break;
                    case IAction_1.ECommonTipType.VisionSettlement:
                    case IAction_1.ECommonTipType.VisionSettlementHard:
                        r = 37;
                        e = t.TidMainText;
                        i = t.TidSubText;
                        _ = t.Type === IAction_1.ECommonTipType.VisionSettlementHard;
                        l = {

                            IsHard: _
                        };
                        return e = e && PublicUtil_1.PublicUtil.GetConfigTextByKey(e);
                        i = i && PublicUtil_1.PublicUtil.GetConfigTextByKey(i), void ControllerHolder_1.ControllerHolder.GenericPromptController.ShowPromptByItsType(r, n, void 0, [e], [i], a, void 0, l, o.Duration, !1, o.Token);
                    case IAction_1.ECommonTipType.PhotographicTip:
                        return e = t.MainText, void ActivityControllerHolder_1.ActivityControllerHolder.FightPhotoController?.ShowFightPhotoTips(e);
                    default:
                        return
                }
                e = e && PublicUtil_1.PublicUtil.GetConfigTextByKey(e);
                i = i && PublicUtil_1.PublicUtil.GetConfigTextByKey(i), ControllerHolder_1.ControllerHolder.GenericPromptController.ShowPromptByItsType(r, n, void 0, [e], [i], a, void 0, void 0, o.Duration, !1, o.Token)
            }
            else i = e.GeneralTextId;
            e = ConfigManager_1.ConfigManager.GenericPromptConfig.GetPromptInfo(i).TypeId, ControllerHolder_1.ControllerHolder.GenericPromptController.ShowPromptByItsType(e, void 0, void 0, void 0, void 0, i)
        }
    }
}
exports.LevelEventPrompt = LevelEventPrompt;
//# sourceMappingURL=LevelEventPrompt.js.map
