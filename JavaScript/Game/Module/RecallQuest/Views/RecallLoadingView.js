"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RecallLoadingView = void 0;
const UE = require("ue");
ModelManager_1 = require("../../../Manager/ModelManager");
LoadingViewBase_1 = require("../../Loading/View/LoadingViewBase");
LguiUtil_1 = require("../../Util/LguiUtil");
class RecallLoadingView extends LoadingViewBase_1.LoadingViewBase
{
    constructor()
    {
        super(...arguments);
        this.QUC = 0
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UITexture], [1, UE.UIText], [2, UE.UIText], [3, UE.UITexture], [4, UE.UIText], [5, UE.UIItem], [6, UE.UIItem], [7, UE.UIItem]]
    }
    OnStart()
    {
        var e = ModelManager_1.ModelManager.RecallQuestModel.GetLoadingId();
        ModelManager_1.ModelManager.LoadingModel.SetSpecifiedLoadingConfigId(e);
        this.QUC = this.GetItem(6).Width, super.OnStart();
        this.RootItem?.SetAlpha(1)
    }
    OnAfterShow()
    {
        super.OnAfterShow()
    }
    UpdateShowTipsUi(e, i)
    {
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), i), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(2), e)
    }
    UpdateProgressRate(e)
    {
        this.SetTextureProgressRate(0, e);
        e = this.QUC * e;
        this.GetItem(5)?.SetAnchorOffsetX(e)
    }
    UpdateProgressValue(e)
    {
        this.SetTextProgressValue(4, e)
    }
    UpdateBgUi(e)
    {
        this.SetTextureByPath(e; this.GetTexture(3); this.Info.Name)
    }
}
exports.RecallLoadingView = RecallLoadingView;
//# sourceMappingURL=RecallLoadingView.js.map
