"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.WheelTowerSeasonRewardView = void 0;
const UE = require("ue");
CommonParamById_1 = require("../../../../../../Core/Define/ConfigCommon/CommonParamById");
ConfigManager_1 = require("../../../../../Manager/ConfigManager");
ModelManager_1 = require("../../../../../Manager/ModelManager");
UiTickViewBase_1 = require("../../../../../Ui/Base/UiTickViewBase");
PopupCaptionItem_1 = require("../../../../../Ui/Common/PopupCaptionItem");
LguiUtil_1 = require("../../../../Util/LguiUtil");
LoopScrollView_1 = require("../../../../Util/ScrollView/LoopScrollView");
ActivityControllerHolder_1 = require("../../../ActivityControllerHolder");
WheelTowerSeasonRewardInfoPanel_1 = require("../Component/SeasonReward/WheelTowerSeasonRewardInfoPanel");
WheelTowerSeasonScoreProgressItem_1 = require("../Component/SeasonReward/WheelTowerSeasonScoreProgressItem");
WheelTowerSeasonTaskItem_1 = require("../Component/SeasonReward/WheelTowerSeasonTaskItem");
class WheelTowerSeasonRewardView extends UiTickViewBase_1.UiTickViewBase
{

    constructor()
    {

        super(...arguments);
        this.CNe = void 0;
        this.lqe = void 0;
        this.UfC = void 0;
        this.Xmf = void 0;
        this.QhC = void 0;
        this.Y5c = 0;
        this.VOe = () =>
        {

            var e = new WheelTowerSeasonTaskItem_1.WheelTowerSeasonTaskItem;
            return e.OnClickToGet = this.qim, e
        };
        this.QMC = () =>
        {

            this.UiViewSequence.StopSequenceByKey("Switch");
            this.UiViewSequence.PlaySequence("Switch")
        };
        this.qim = () =>
        {

            ActivityControllerHolder_1.ActivityControllerHolder.WheelTowerController.RequestSeasonTaskReceive().then(() =>
            {

                this.Oim();
                this.dx_()
            })
        };
        this.mx_ = () =>
        {

            ActivityControllerHolder_1.ActivityControllerHolder.WheelTowerController.RequestSeasonScoreReceive().then(() =>
            {

                this.A3d();
                this.dx_()
            })
        };
        this.I5t = () =>
        {

            this.CloseMe()
        }
    }
    OnRegisterComponent()
    {

        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIText], [2, UE.UIItem], [3, UE.UILoopScrollViewComponent], [5, UE.UIItem], [4, UE.UIItem], [6, UE.UIText], [7, UE.UITexture], [8, UE.UITexture]]
    }
    async OnBeforeStartAsync()
    {

        this.CNe = ModelManager_1.ModelManager.WheelTowerModel.ActivityData;
        this.Y5c = this.CNe.GetCurrentSeasonId();
        this.lqe = new PopupCaptionItem_1.PopupCaptionItem;
        this.UfC = new WheelTowerSeasonRewardInfoPanel_1.WheelTowerSeasonRewardInfoPanel;
        this.Xmf = new LoopScrollView_1.LoopScrollView(this.GetLoopScrollViewComponent(3); this.GetItem(4).GetOwner(); this.VOe);
        this.QhC = new WheelTowerSeasonScoreProgressItem_1.WheelTowerSeasonScoreProgressItem, await Promise.all([this.lqe.CreateThenShowByActorAsync(this.GetItem(0).GetOwner());
this.UfC.CreateThenShowByActorAsync(this.GetItem(2).GetOwner());
this.QhC.CreateThenShowByActorAsync(this.GetItem(5).GetOwner())]);
        this.lqe.SetCloseCallBack(this.I5t);
        this.UfC.PlaySwitchTween = this.QMC;
        this.QhC.OnClickToGet = this.mx_, ModelManager_1.ModelManager.WheelTowerModel?.ActivityData.RecordReadSeasonReward(), await ActivityControllerHolder_1.ActivityControllerHolder.WheelTowerController.RequestSeasonTaskProgress();
        this.nOe()
    }
    OnTick(e)
    {

        var i = this.CNe.GetSeasonTaskList();
        if (!(i.length <= 0))
        {

            var r = this.Xmf.GetDisplayGridNum();
            for (let e = this.Xmf.Iei; e < r; e++) this.Xmf.UnsafeGetGridProxy(e)?.OnTick()
        }
    }
    xfC()
    {

        var e = CommonParamById_1.configCommonParamById.GetIntConfig("NewTowerScoreItem") ?? 0;
        i = ModelManager_1.ModelManager.InventoryModel.GetItemCountByConfigId(e);
        r = [];
        for (const o of ConfigManager_1.ConfigManager.WheelTowerConfig.GetSeasonScoreRewardConfigList(this.Y5c))
        {

            var t = {

                Score: o.Score,
                CurScore: i,
                IsReceived: this.CNe.IsSeasonScoreRewardReceived(o.Id),
                DropId: o.DropId,
                MotorPreviewId: o.MotorPreviewId
            };
            r.push(t)
        }
        return r
    }
    nOe()
    {

        this.mGe();
        this.A3d();
        this.Oim();
        this.dx_()
    }
    mGe()
    {

        var e = ConfigManager_1.ConfigManager.WheelTowerConfig.GetSeasonConfig(this.Y5c);
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(6), e.Name), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), "WheelTower_SeasonReward_EndVersion", e.EndVersionId);
        this.SetTextureByPath(e.SmallIcon; this.GetTexture(7));
        this.SetTextureByPath(e.VersionIcon; this.GetTexture(8))
    }
    A3d()
    {

        var e = this.xfC();
        this.UfC.RefreshDataList(e)
    }
    Oim()
    {

        var e = this.CNe.GetSeasonTaskList().sort((e, i) =>
        {

            return e.Status !== i.Status ? e.Status - i.Status : (e = ConfigManager_1.ConfigManager.WheelTowerConfig.GetSeasonTaskRewardConfig(e.Id); i = ConfigManager_1.ConfigManager.WheelTowerConfig.GetSeasonTaskRewardConfig(i.Id), e.Index - i.Index)
        });
        this.Xmf.RefreshByData(e, !0, void 0, !0)
    }
    dx_()
    {

        var e = CommonParamById_1.configCommonParamById.GetIntConfig("NewTowerScoreItem") ?? 0;
        e = ModelManager_1.ModelManager.InventoryModel.GetItemCountByConfigId(e);
        i = this.xfC();
        this.QhC.Refresh(e, i)
    }
}
exports.WheelTowerSeasonRewardView = WheelTowerSeasonRewardView;
//# sourceMappingURL=WheelTowerSeasonRewardView.js.map
