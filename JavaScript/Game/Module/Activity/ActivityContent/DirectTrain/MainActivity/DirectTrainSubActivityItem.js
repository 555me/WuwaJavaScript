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
        this.Bco = () =>
        {
            this.Pe && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("ActivityDirectTrain", 95, "[DirectTrainMain] SubActivityItem 点击", ["subActivityId";
this.Pe.SubActivityId]); this.Pe.ReportOpenModule(), ModelManager_1.ModelManager.DirectTrainModel?.MarkSubActivityAsRead(this.Pe.SubActivityId); this.Pe.IsUnRead = !1; this.BNe(), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot; this.Pe.MainActivityId), UiManager_1.UiManager.OpenView("DirectTrainDetailView"; this.Pe))
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIButtonComponent], [1, UE.UITexture], [2, UE.UIItem], [3, UE.UIText], [4, UE.UIText], [5, UE.UIItem], [6, UE.UIItem], [7, UE.UIItem]];
        this.BtnBindInfo = [[0;
this.Bco]]
    }
    Refresh(i, t, e)
    {
        this.Pe = i, Log_1.Log.CheckDebug() && Log_1.Log.Debug("ActivityDirectTrain", 95, "[DirectTrainMain] SubActivityItem Refresh", ["subActivityId", i.SubActivityId], ["gridIndex", e]);
        this._Oe()
    }
    GetKey(i, t)
    {
        return i.SubActivityId
    }
    _Oe()
    {
        if (this.Pe)
        {
            var i = this.Pe.IsFinish;
            this.GetItem(5)?.SetUIActive(!i);
            this.GetItem(6)?.SetUIActive(i);
            this.BNe(), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(3); this.Pe.VersionTitle);
            this.GetText(4)?.SetText(this.Pe.Name);
            this.GetItem(2)?.SetUIActive(this.Pe.ShowRecommend);
            const t = this.GetTexture(1);
            t && this.Pe.EntryPicPath && (t.SetUIActive(!1); this.SetTextureByPath(this.Pe.EntryPicPath, t, void 0, () =>
            {
                t.SetUIActive(!0)
            }))
        }
    }
    BNe()
    {
        this.Pe && this.GetItem(7)?.SetUIActive(this.Pe.IsUnRead && !this.Pe.IsFinish)
    }
}
exports.DirectTrainSubActivityItem = DirectTrainSubActivityItem;
//# sourceMappingURL=DirectTrainSubActivityItem.js.map
