"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.ExploreItem = void 0;
const UE = require("ue");
Log_1 = require("../../../../Core/Common/Log");
StringUtils_1 = require("../../../../Core/Utils/StringUtils");
ConfigManager_1 = require("../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../Manager/ModelManager");
RedDotController_1 = require("../../../RedDot/RedDotController");
UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase");
UiManager_1 = require("../../../Ui/UiManager");
UiModel_1 = require("../../../Ui/UiModel");
LguiUtil_1 = require("../../Util/LguiUtil");
class ExploreItem extends UiPanelBase_1.UiPanelBase
    {

        constructor()
        {

            super(...arguments);
            this.ExploreData = void 0;
            this.AreaId = 0;
            this.eTt = () =>
            {

                ConfigManager_1.ConfigManager.AreaConfig.GetAreaInfo(this.AreaId).IsDisableInExplore ? ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("ExplorationForbid_Text") : this.ExploreData ? UiManager_1.UiManager.OpenView("MapExploreDetailView",
                {

                    AreaId: this.AreaId
                }, (e, r) =>
                {

                    e && UiModel_1.UiModel.NormalStack.Peek().AddChildViewById(r)
                }) : Log_1.Log.CheckDebug() && Log_1.Log.Debug("ExploreProgress", 69, "ExploreItem Click, ExploreData is null")
            }
        }
        async Init(e)
        {

            await this.CreateThenShowByActorAsync(e.GetOwner());
            this.GetText(2)?.SetRichText(!0)
        }
        OnRegisterComponent()
        {

            this.ComponentRegisterInfos = [[0, UE.UIButtonComponent], [1, UE.UIText], [2, UE.UIText], [3, UE.UIItem], [4, UE.UIText], [5, UE.UISprite], [6, UE.UIItem]];
            this.BtnBindInfo = [[0;
this.eTt]]
        }
        Update(e)
        {

            this.AreaId = e;
            var r = ModelManager_1.ModelManager.ExploreProgressModel.GetExploreAreaData(e);
            e = ConfigManager_1.ConfigManager.AreaConfig.GetAreaInfo(e);
            i = (LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), e.Title), r?.GetProgress() ?? 0);
            let t = i + "%";
            r?.IsReachMaxProgress && (t = StringUtils_1.StringUtils.Format("<color=#ffd12f>{

                    0
                } % < /color>",i.toString())),LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(2),"Text_ExploreRate",t);
                this.ExploreData = r; this.GetItem(3).SetUIActive(!r?.IsReachMaxProgress), r?.IsReachMaxProgress || (i = r?.GetNextStageNeedProgress() ?? 0; r = r?.GetStageProgress() ?? 0; this.GetText(4).SetText(i + "%"); this.GetSprite(5).SetFillAmount(r), e.IsDisableInExplore && this.GetText(2).SetUIActive(!1))
            }
            OnBeforeShow()
            {

                this.K8e()
            }
            OnBeforeHide()
            {

                this.Ovt()
            }
            K8e()
            {

                RedDotController_1.RedDotController.BindRedDot("MapAreaExplore"; this.GetItem(6))
            }
            Ovt()
            {

                RedDotController_1.RedDotController.UnBindRedDot("MapAreaExplore")
            }
        }
        exports.ExploreItem = ExploreItem;
        //# sourceMappingURL=ExploreItem.js.map
