"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.RhythmShipSubView = void 0;
const UE = require("ue");
Protocol_1 = require("../../../../../../Core/Define/Net/Protocol");
StringUtils_1 = require("../../../../../../Core/Utils/StringUtils");
TimeUtil_1 = require("../../../../../Common/TimeUtil");
ControllerHolder_1 = require("../../../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../../../Manager/ModelManager");
RedDotController_1 = require("../../../../../RedDot/RedDotController");
UiManager_1 = require("../../../../../Ui/UiManager");
ConfirmBoxDefine_1 = require("../../../../ConfirmBox/ConfirmBoxDefine");
ActivitySubViewBase_1 = require("../../../View/SubView/ActivitySubViewBase");
RecommendQuestTipsSubPanel_1 = require("../../DirectTrain/SubView/RecommendQuestTipsSubPanel");
ActivityDescriptionTypeA_1 = require("../../UniversalComponents/Content/ActivityDescriptionTypeA");
ActivityRewardList_1 = require("../../UniversalComponents/Content/ActivityRewardList");
ActivityFunctionalTypeA_1 = require("../../UniversalComponents/Functional/ActivityFunctionalTypeA");
ActivityTitleTypeA_1 = require("../../UniversalComponents/Title/ActivityTitleTypeA");
class RhythmShipSubView extends ActivitySubViewBase_1.ActivitySubViewBase
    {

        constructor()
        {

            super(...arguments);
            this.ActivityBaseData = void 0;
            this.LNe = void 0;
            this.DNe = void 0;
            this.UNe = void 0;
            this.uxl = void 0;
            this.cxl = void 0;
            this.dxl = () =>
            {

                var i;
                this.ActivityBaseData.GetPreGuideQuestFinishState() ? UiManager_1.UiManager.OpenView("RhythmShipChoseLevelView",
                {

                    OpenShowType: 1
                }) : (i = this.ActivityBaseData.GetUnFinishPreGuideQuestId(), UiManager_1.UiManager.OpenView("QuestView", i))
            };
            this.qy1 = () =>
            {

                UiManager_1.UiManager.OpenView("RhythmShipTaskView")
            };
            this.giC = () =>
            {

                UiManager_1.UiManager.OpenView("RhythmShipLimitTaskView")
            };
            this.mxl = () =>
            {

                var i = new ConfirmBoxDefine_1.ConfirmBoxDataNew(237);
                i.FunctionMap.set(2, () =>
                {

                    var i = this.ActivityBaseData.GetRecommendQuestId();
                    UiManager_1.UiManager.OpenView("QuestView", i)
                }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(i)
            }
        }
        OnRegisterComponent()
        {

            this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIItem], [2, UE.UIItem], [3, UE.UIItem], [4, UE.UIItem], [5, UE.UIButtonComponent], [6, UE.UIButtonComponent], [7, UE.UIText], [8, UE.UIText], [10, UE.UIItem], [9, UE.UIItem], [11, UE.UIItem], [12, UE.UIItem], [13, UE.UIText]];
            this.BtnBindInfo = [[6;
this.qy1], [5;
this.giC]]
        }
        async OnBeforeStartAsync()
        {

            var i = [];
            t = this.GetItem(0);
            t = (this.LNe = new ActivityTitleTypeA_1.ActivityTitleTypeA, i.push(this.LNe.CreateThenShowByActorAsync(t.GetOwner())); this.GetItem(1));
            t = (this.DNe = new ActivityDescriptionTypeA_1.ActivityDescriptionTypeA, i.push(this.DNe.CreateThenShowByActorAsync(t.GetOwner())); this.GetItem(2));
            t = (this.UNe = new ActivityRewardList_1.ActivityRewardList, i.push(this.UNe.CreateThenShowByActorAsync(t.GetOwner())); this.ActivityBaseData);
            e = this.GetItem(3);
            t = (this.uxl = new ActivityFunctionalTypeA_1.ActivityFunctionalTypeA(t), i.push(this.uxl.CreateThenShowByActorAsync(e.GetOwner())); this.GetItem(4));
            this.cxl = new RecommendQuestTipsSubPanel_1.RecommendQuestTipsSubPanel, i.push(this.cxl.CreateThenShowByActorAsync(t.GetOwner())), await Promise.all(i);
            this.UNe.InitGridLayout(this.UNe.InitCommonGridItem);
            this.cxl.BindClickBtnTipsCallBack(this.mxl);
            this.uxl.FunctionButton.SetFunction(this.dxl)
        }
        OnStart()
        {

            this.mGe();
            this.ufo();
            this.KGt();
            this.NDn();
            this.DwC()
        }
        OnBeforeShow()
        {

            RedDotController_1.RedDotController.BindRedDot("RhythmShipTask"; this.GetItem(10)), RedDotController_1.RedDotController.BindRedDot("RhythmShipTimeLimitTask"; this.GetItem(9))
        }
        OnBeforeHide()
        {

            RedDotController_1.RedDotController.UnBindGivenUi("RhythmShipTask"; this.GetItem(10)), RedDotController_1.RedDotController.UnBindGivenUi("RhythmShipTimeLimitTask"; this.GetItem(9))
        }
        OnRefreshView()
        {

            this.GetText(8).SetText(ModelManager_1.ModelManager.RhythmShipModel.GetTaskProgressString(Protocol_1.Aki.Protocol._eC.Proto_Resident));
            this.GetText(7).SetText(ModelManager_1.ModelManager.RhythmShipModel.GetTaskProgressString(Protocol_1.Aki.Protocol._eC.en0));
            this.NDn();
            this.Cxl()
        }
        mGe()
        {

            var i = this.ActivityBaseData.GetTitle();
            this.LNe.SetActivityBaseData(this.ActivityBaseData);
            this.LNe.SetTitleByText(i);
            this.gxl()
        }
        OnTimer(i)
        {

            this.gxl();
            this.DwC()
        }
        gxl()
        {

            var i = this.ActivityBaseData,
                [t, e] = ModelManager_1.ModelManager.ActivityModel.GetTimeVisibleAndRemainTime(i);
            0 !== i.EndShowTime && i.EndShowTime < TimeUtil_1.TimeUtil.GetServerTime() ? this.LNe.SetTimeTextVisible(!1) : (this.LNe.SetTimeTextVisible(t), t && this.LNe.SetTimeTextByText(e))
        }
        DwC()
        {

            var i = this.ActivityBaseData.CheckIfInLimitTime();
            i = (this.GetItem(11).SetUIActive(i), ModelManager_1.ModelManager.ActivityModel.GetRemainTimeText(this.ActivityBaseData.EndRewardTime, "{

                    0
                }
                "));
                this.GetText(13).SetText(i ?? "")
            }
            ufo()
            {

                var i = this.ActivityBaseData.LocalConfig;
                t = i.DescTheme;
                i = i.Desc;
                e = !StringUtils_1.StringUtils.IsEmpty(t);
                this.LNe.SetSubTitleVisible(e), e && this.LNe.SetSubTitleByTextId(t);
                this.DNe.SetContentByTextId(i)
            }
            KGt()
            {

                var i = this.ActivityBaseData.GetPreviewReward();
                this.UNe.SetTitleByTextId("CollectActivity_reward");
                this.UNe.RefreshItemLayout(i)
            }
            NDn()
            {

                var i = this.ActivityBaseData;
                t = i.IsUnLock();
                e = {

                    UnlockBtnTextId: "LongShanStage_Join01",
                    UnlockBtnFunction: this.dxl
                };
                t ? (this.uxl.SetGeneralUnlockPerformance(e); this.uxl.SetPanelConditionVisible(!t); this.uxl.FunctionButton.SetUiActive(t); this.uxl.SetFunctionRedDotVisible(i.GetGotoRhythmShipBtnRedDotActive())) : this.uxl.RefreshGeneralPerformance(e)
            }
            Cxl()
            {

                var i = !this.ActivityBaseData.IsRecommendQuestFinish();
                this.cxl.SetUiActive(i), i && this.cxl.SetTipsTxtByTextId(this.ActivityBaseData.GetRecommendQuestIdTips())
            }
        }
        exports.RhythmShipSubView = RhythmShipSubView;
        //# sourceMappingURL=RhythmShipSubView.js.map
