"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.AlterMarksView = void 0;
const EventDefine_1 = require("../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../Common/Event/EventSystem");
TimeUtil_1 = require("../../../Common/TimeUtil");
ModelManager_1 = require("../../../Manager/ModelManager");
SneakController_1 = require("../../../World/Controller/SneakController");
AlertMarkPresentationCoordinator_1 = require("./AlertMarks/AlertMarkPresentationCoordinator");
AlterTime_1 = require("./AlterTime");
BattleChildView_1 = require("./BattleChildView/BattleChildView");
class AlterMarksView extends BattleChildView_1.BattleChildView
{
    constructor()
    {
        super(...arguments);
        this.oRS = void 0;
        this.J$e = !1;
        this.z$e = 0;
        this.Z$e = 0;
        this.eYe = 0;
        this.iYe = void 0;
        this.QTS = !1;
        this._Ye = (t, e) =>
        {
            t ? (ModelManager_1.ModelManager.AlertMarkModel.RemoveAllByType(1); this.J$e = !0; this.z$e = e, EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.OnChildQuestNodeFinish; this.Uxe) || EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnChildQuestNodeFinish; this.Uxe)) : this.J$e = !1;
            this.iYe?.SetVisible(this.J$e);
            this.nRS()
        };
        this.Uxe = () =>
        {
            this.mYe()
        };
        this.nRS = () =>
        {
            this.SetActive(this.QTS && this.sRS())
        };
        this.gYe = () =>
        {
            this.nRS()
        };
        this.fYe = () =>
        {
            this.nRS()
        }
    }
    Initialize(t)
    {
        super.Initialize(t);
        this.SetActive(!1);
        this.oRS = new AlertMarkPresentationCoordinator_1.AlertMarkPresentationCoordinator(this.RootItem; this.nRS);
        this.oRS.Initialize(), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnSneakFoundChange; this._Ye), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.SneakStart; this.gYe), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.SneakEnd; this.fYe);
        this.iYe = new AlterTime_1.AlterTime;
        this.iYe.CreateByResourceIdAsync("UiItem_Sneakshijian"; this.RootItem);
        this.nRS()
    }
    Reset()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnSneakFoundChange; this._Ye), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.SneakStart; this.gYe), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.SneakEnd; this.fYe), EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.OnChildQuestNodeFinish; this.Uxe) && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnChildQuestNodeFinish; this.Uxe);
        this.oRS?.Reset();
        this.oRS = void 0;
        this.iYe?.Destroy();
        this.iYe = void 0;
        this.z40(), super.Reset()
    }
    Update(t)
    {
        this.oRS?.Tick();
        this.aRS()
    }
    OnBattleHudVisibleChanged(t)
    {
        this.QTS = t;
        this.oRS?.SetHudVisible(t);
        this.nRS()
    }
    aRS()
    {
        this.J$e && (this.eYe = TimeUtil_1.TimeUtil.GetServerTimeStamp() / TimeUtil_1.TimeUtil.InverseMillisecond; this.Z$e = (this.z$e - this.eYe) * TimeUtil_1.TimeUtil.InverseMillisecond; this.Z$e < 0 ? this.mYe() : this.iYe?.SetCountdownText(this.Z$e))
    }
    mYe()
    {
        this.J$e && (this.J$e = !1; this.iYe?.SetVisible(!1); this.nRS())
    }
    z40()
    {
        this.J$e = !1;
        this.z$e = 0;
        this.Z$e = 0;
        this.eYe = 0
    }
    sRS()
    {
        return SneakController_1.SneakController.IsSneaking || this.J$e || (this.oRS?.HasScreenMarks() ?? !1)
    }
}
exports.AlterMarksView = AlterMarksView;
//# sourceMappingURL=AlterMarksView.js.map
