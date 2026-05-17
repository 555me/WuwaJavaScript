"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.CyberPunkTaskView = void 0;
const UE = require("ue"),
    EventDefine_1 = require("../../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../../Common/Event/EventSystem"),
    ControllerHolder_1 = require("../../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    UiViewBase_1 = require("../../../../../Ui/Base/UiViewBase"),
    UiManager_1 = require("../../../../../Ui/UiManager"),
    GenericLayout_1 = require("../../../../Util/Layout/GenericLayout"),
    GenericScrollViewNew_1 = require("../../../../Util/ScrollView/GenericScrollViewNew"),
    ActivityControllerHolder_1 = require("../../../ActivityControllerHolder"),
    Collaborative34Data_1 = require("../Collaborative34Data"),
    CyberPunkTaskScrollItem_1 = require("../Item/CyberPunkTaskScrollItem"),
    CyberPunkTaskSliderItem_1 = require("../Item/CyberPunkTaskSliderItem"),
    CyberPunkTaskTopItem_1 = require("../Item/CyberPunkTaskTopItem"),
    CyberPunkTaskTabItem_1 = require("./CyberPunkTaskTabItem");
class CyberPunkTaskView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.Icc = void 0, this.B7t = void 0, this.OOe = void 0, this.Vtu = void 0, this.fVl = 0, this.e8p = void 0, this.yvt = [], this.kOe = () => {
            this.FNe()
        }, this.t8p = () => {
            if (0 === this.yvt.length) {
                if (this.QPn(), 0 === this.yvt.length) return;
                this.Og()
            } else this._Xa(this.yvt[this.fVl]);
            this.XXC()
        }, this.PWa = e => {
            var t = ActivityControllerHolder_1.ActivityControllerHolder.Collaborative34Controller?.GetCurrentActivityData();
            t && t.Id === e && this.XXC()
        }, this.etc = (t, e) => {
            this.e8p && this.e8p.SetSelected(!1), this.e8p = e, this.e8p.SetSelected(!0);
            var i, e = this.yvt.find(e => e.TabId === t);
            e && (i = this.yvt.indexOf(e), this.fVl !== i) && (this.fVl = i, this._Xa(e))
        }, this.i8p = e => {
            ActivityControllerHolder_1.ActivityControllerHolder.Collaborative34Controller?.RequestScoreReward(e)
        }, this._5e = () => {
            UiManager_1.UiManager.CloseView("CyberPunkTaskView")
        }, this.B5e = () => {
            var e;
            this.Vtu && 0 < (e = this.Vtu.GetCurrentItemId()) && ControllerHolder_1.ControllerHolder.ItemController.OpenItemTipsByItemId(e)
        }, this.u6t = () => {
            var e = new CyberPunkTaskTabItem_1.CyberPunkTaskTabItem;
            return e.OnTabClickCallback = this.etc, e
        }, this.kou = () => new CyberPunkTaskScrollItem_1.CyberPunkTaskScrollItem
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIVerticalLayout],
            [2, UE.UIExtendToggle],
            [3, UE.UIButtonComponent],
            [4, UE.UIText],
            [5, UE.UIScrollViewWithScrollbarComponent],
            [6, UE.UIItem],
            [7, UE.UIItem]
        ], this.BtnBindInfo = [
            [3, this.B5e]
        ]
    }
    async OnBeforeStartAsync() {
        await this.r8p(), this.wsc(), this.o8p(), await this.n8p(), this.QPn()
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnCollaborative34TaskRefresh, this.t8p), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.RefreshCommonActivityRedDot, this.PWa), ControllerHolder_1.ControllerHolder.ActivityController.RegisterRefreshTimerDelegate(this.kOe)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnCollaborative34TaskRefresh, this.t8p), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.RefreshCommonActivityRedDot, this.PWa), ControllerHolder_1.ControllerHolder.ActivityController.UnregisterRefreshTimerDelegate(this.kOe)
    }
    OnBeforeShow() {
        0 < this.yvt.length && this.Og()
    }
    async r8p() {
        this.Icc = new CyberPunkTaskTopItem_1.CyberPunkTaskTopItem, this.Icc.SetOnClose(this._5e), await this.Icc.CreateThenShowByActorAsync(this.GetItem(0).GetOwner())
    }
    wsc() {
        var e = this.GetVerticalLayout(1);
        this.B7t = new GenericLayout_1.GenericLayout(e, this.u6t, void 0, !1)
    }
    o8p() {
        var e = this.GetScrollViewWithScrollbar(5);
        this.OOe = new GenericScrollViewNew_1.GenericScrollViewNew(e, this.kou)
    }
    async n8p() {
        var e = this.GetItem(7);
        return this.Vtu = new CyberPunkTaskSliderItem_1.CyberPunkTaskSliderItem, this.Vtu.SetOnClaim(this.i8p), this.Vtu.CreateThenShowByActorAsync(e.GetOwner()).then(() => {
            this.XXC()
        })
    }
    QPn() {
        var e = ActivityControllerHolder_1.ActivityControllerHolder.Collaborative34Controller?.GetCurrentActivityData();
        e && (this.yvt = e.GetCyberPunkTaskTabDataList())
    }
    Og() {
        0 !== this.yvt.length && (this.B7t?.RefreshByData(this.yvt, () => {
            this.s8p()
        }), this.FNe())
    }
    s8p() {
        if (0 !== this.yvt.length) {
            var e = this.yvt[0],
                t = this.B7t?.GetLayoutItemByIndex(0);
            if (t) {
                t.SetTabIconByTabId(e.TabId), this.e8p = t, this.e8p.SetSelected(!0), this.fVl = 0, this._Xa(e);
                for (let e = 1; e < this.yvt.length; e++) {
                    var i = this.yvt[e];
                    (this.B7t?.GetLayoutItemByIndex(e))?.SetTabIconByTabId(i.TabId)
                }
            }
        }
    }
    _Xa(e) {
        var t = ActivityControllerHolder_1.ActivityControllerHolder.Collaborative34Controller?.GetCurrentActivityData();
        t ? (t = t.GetCyberPunkTaskListByTabId(e.TabId), this.OOe?.RefreshByData(t)) : this.OOe?.RefreshByData([])
    }
    XXC() {
        var e, t;
        this.Vtu && (e = ActivityControllerHolder_1.ActivityControllerHolder.Collaborative34Controller?.GetCurrentActivityData()) && (e = e.GetCyberPunkTaskSliderData(), (t = new Collaborative34Data_1.Collaborative34TaskData).Id = e.Id, t.Target = e.Target, t.Current = e.Current, t.Status = e.Status, this.Vtu.Refresh(t, !1, 0))
    }
    FNe() {
        var e, t = ActivityControllerHolder_1.ActivityControllerHolder.Collaborative34Controller?.GetCurrentActivityData();
        t && ([t, e] = ModelManager_1.ModelManager.ActivityModel.GetTimeVisibleAndRemainTime(t), t) ? this.GetText(4)?.SetText(e) : this.GetText(4)?.SetText("")
    }
}
exports.CyberPunkTaskView = CyberPunkTaskView;
//# sourceMappingURL=CyberPunkTaskView.js.map