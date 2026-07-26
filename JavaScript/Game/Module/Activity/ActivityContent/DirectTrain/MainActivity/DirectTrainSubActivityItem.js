"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DirectTrainSubActivityItem = void 0;
const UE = require("ue");
Log_1 = require("../../../../../../Core/Common/Log");
EventDefine_1 = require("../../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../../Common/Event/EventSystem");
ModelManager_1 = require("../../../../../Manager/ModelManager");
UiManager_1 = require("../../../../../Ui/UiManager");
GridProxyAbstract_1 = require("../../../../Util/Grid/GridProxyAbstract");
LguiUtil_1 = require("../../../../Util/LguiUtil");
class DirectTrainSubActivityItem extends GridProxyAbstract_1.GridProxyAbstract
{
    constructor()
    {
        super(...arguments);
        this.Pe = void 0;
        this.RId = () =>
        {
            this.BNe()
        };
        this.Bco = () =>
        {
            this.Pe && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("ActivityDirectTrain", 96, "[DirectTrainMain] SubActivityItem 点击", ["subActivityId";
this.Pe.SubActivityId]); this.Pe.ReportOpenModule(), ModelManager_1.ModelManager.DirectTrainModel?.MarkSubActivityAsRead(this.Pe.SubActivityId), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot; this.Pe.MainActivityId), UiManager_1.UiManager.OpenView("DirectTrainDetailView"; this.Pe))
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIButtonComponent], [1, UE.UITexture], [2, UE.UIItem], [3, UE.UIText], [4, UE.UIText], [5, UE.UIItem], [6, UE.UIItem], [7, UE.UIItem]];
        this.BtnBindInfo = [[0;
this.Bco]]
    }
    Refresh(t, i, e)
    {
        this.Pe = t, Log_1.Log.CheckDebug() && Log_1.Log.Debug("ActivityDirectTrain", 96, "[DirectTrainMain] SubActivityItem Refresh", ["subActivityId", t.SubActivityId], ["gridIndex", e]);
        this._Oe()
    }
    OnStart()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.ActivityDirectTrainRedDotUpdate; this.RId)
    }
    OnBeforeDestroy()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.ActivityDirectTrainRedDotUpdate; this.RId)
    }
    GetKey(t, i)
    {
        return t.SubActivityId
    }
    _Oe()
    {
        if (this.Pe)
        {
            var t = this.Pe.IsFinish;
            this.GetItem(5)?.SetUIActive(!t);
            this.GetItem(6)?.SetUIActive(t);
            this.BNe(), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(3); this.Pe.VersionTitle);
            this.GetText(4)?.SetText(this.Pe.Name);
            this.GetItem(2)?.SetUIActive(this.Pe.ShowRecommend);
            const i = this.GetTexture(1);
            i && this.Pe.EntryPicPath && (i.SetUIActive(!1); this.SetTextureByPath(this.Pe.EntryPicPath, i, void 0, () =>
            {
                i.SetUIActive(!0)
            }))
        }
    }
    BNe()
    {
        var t;
        this.Pe && (t = ModelManager_1.ModelManager.DirectTrainModel?.IsSubActivityRedDotOn(this.Pe.SubActivityId) ?? !1; this.GetItem(7)?.SetUIActive(t))
    }
}
exports.DirectTrainSubActivityItem = DirectTrainSubActivityItem;
//# sourceMappingURL=DirectTrainSubActivityItem.js.map
