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
    CyberPunkData_1 = require("../CyberPunkData"),
    CyberPunkTaskScrollItem_1 = require("../Item/CyberPunkTaskScrollItem"),
    CyberPunkTaskSliderItem_1 = require("../Item/CyberPunkTaskSliderItem"),
    CyberPunkTaskTopItem_1 = require("../Item/CyberPunkTaskTopItem"),
    CyberPunkTaskTabItem_1 = require("./CyberPunkTaskTabItem");
class CyberPunkTaskView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.Icc = void 0, this.B7t = void 0, this.OOe = void 0, this.A40 = void 0, this
            .Vtu = void 0, this.fVl = 0, this.yKp = void 0, this.yvt = [], this.kOe = () => {
                this.FNe()
            }, this.f_0 = () => {
                if (0 === this.yvt.length) {
                    if (this.QPn(), 0 === this.yvt.length) return;
                    this.Og()
                } else this._Xa(this.yvt[this.fVl]);
                this.zXC()
            }, this.PWa = e => {
                var t = ActivityControllerHolder_1.ActivityControllerHolder.CyberPunkController
                    ?.GetCurrentActivityData();
                t && t.Id === e && this.zXC()
            }, this.etc = (t, e) => {
                this.yKp && this.yKp.SetSelected(!1), this.yKp = e, this.yKp.SetSelected(!0);
                var i, e = this.yvt.find(e => e.TabId === t);
                e && (i = this.yvt.indexOf(e), this.fVl !== i) && (this.fVl = i, this._Xa(e, !0))
            }, this.MKp = e => {
                ActivityControllerHolder_1.ActivityControllerHolder.CyberPunkController?.RequestScoreReward(e)
            }, this._5e = () => {
                UiManager_1.UiManager.CloseView("CyberPunkTaskView")
            }, this.B5e = () => {
                var e;
                this.Vtu && 0 < (e = this.Vtu.GetCurrentItemId()) && ControllerHolder_1.ControllerHolder
                    .ItemController.OpenItemTipsByItemId(e)
            }, this.u6t = () => {
                var e = new CyberPunkTaskTabItem_1.CyberPunkTaskTabItem;
                return e.OnTabClickCallback = this.etc, e
            }, this.kou = () => new CyberPunkTaskScrollItem_1.CyberPunkTaskScrollItem, this.U40 = () => {
                this.A40?.Play()
            }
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
        await this.EKp(), this.wsc(), this.IKp(), await this.TKp(), this.QPn()
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnCyberPunkTaskRefresh, this.f_0), EventSystem_1
            .EventSystem.Add(EventDefine_1.EEventName.RefreshCommonActivityRedDot, this.PWa), ControllerHolder_1
            .ControllerHolder.ActivityController.RegisterRefreshTimerDelegate(this.kOe)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnCyberPunkTaskRefresh, this.f_0),
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.RefreshCommonActivityRedDot, this.PWa),
            ControllerHolder_1.ControllerHolder.ActivityController.UnregisterRefreshTimerDelegate(this.kOe)
    }
    OnBeforeShow() {
        0 < this.yvt.length && this.Og()
    }
    async EKp() {
        this.Icc = new CyberPunkTaskTopItem_1.CyberPunkTaskTopItem, this.Icc.SetOnClose(this._5e), await this
            .Icc.CreateThenShowByActorAsync(this.GetItem(0)
                .GetOwner())
    }
    wsc() {
        var e = this.GetVerticalLayout(1);
        this.B7t = new GenericLayout_1.GenericLayout(e, this.u6t, void 0, !1)
    }
    IKp() {
        var e = this.GetScrollViewWithScrollbar(5),
            e = (this.OOe = new GenericScrollViewNew_1.GenericScrollViewNew(e, this.kou), e.GetContent());
        this.A40 = e?.GetComponentByClass(UE.UIInturnAnimController.StaticClass())
    }
    async TKp() {
        var e = this.GetItem(7);
        return this.Vtu = new CyberPunkTaskSliderItem_1.CyberPunkTaskSliderItem, this.Vtu.SetOnClaim(this.MKp),
            this.Vtu.CreateThenShowByActorAsync(e.GetOwner())
            .then(() => {
                this.zXC()
            })
    }
    QPn() {
        var e = ActivityControllerHolder_1.ActivityControllerHolder.CyberPunkController
        ?.GetCurrentActivityData();
        e && (this.yvt = e.GetCyberPunkTaskTabDataList())
    }
    Og() {
        0 !== this.yvt.length && (this.B7t?.RefreshByData(this.yvt, () => {
            this.C_0()
        }), this.FNe())
    }
    C_0() {
        if (0 !== this.yvt.length) {
            let t = this.fVl;
            (t < 0 || t >= this.yvt.length) && (t = 0);
            var e = this.yvt[t],
                i = this.B7t?.GetLayoutItemByIndex(t);
            if (e && i) {
                for (let e = 0; e < this.yvt.length; e++) {
                    var r = this.yvt[e],
                        s = this.B7t?.GetLayoutItemByIndex(e);
                    s?.SetTabIconByTabId(r.TabId), s?.SetSelected(e === t)
                }
                this.yKp = i, this.yKp.SetSelected(!0), this.fVl = t, this._Xa(e)
            }
        }
    }
    _Xa(e, t = !1) {
        var i = ActivityControllerHolder_1.ActivityControllerHolder.CyberPunkController
        ?.GetCurrentActivityData();
        i ? (i = i.GetCyberPunkTaskListByTabId(e.TabId), this.OOe?.RefreshByData(i, () => {
            t && this.D40(), this.U40()
        })) : this.OOe?.RefreshByData([])
    }
    D40() {
        this.GetScrollViewWithScrollbar(5)
            ?.SetScrollProgress(0), this.OOe?.GetScrollItemList()
            .forEach(e => {
                e.ResetScroll()
            })
    }
    zXC() {
        var e, t;
        this.Vtu && (e = ActivityControllerHolder_1.ActivityControllerHolder.CyberPunkController
            ?.GetCurrentActivityData()) && (e = e.GetCyberPunkTaskSliderData(), (t = new CyberPunkData_1
                .CyberPunkTaskData)
            .Id = e.Id, t.Target = e.Target, t.Current = e.Current, t.Status = e.Status, this.Vtu.Refresh(t,
                !1, 0))
    }
    FNe() {
        var e, t = ActivityControllerHolder_1.ActivityControllerHolder.CyberPunkController
            ?.GetCurrentActivityData();
        t && ([t, e] = ModelManager_1.ModelManager.ActivityModel.GetTimeVisibleAndRemainTime(t), t) ? this
            .GetText(4)
            ?.SetText(e) : this.GetText(4)
            ?.SetText("")
    }
    GetGuideUiItemAndUiItemForShowEx(e) {
        return !(e.length <= 0) && "BackToBattleViewBtn" === e[0] && (e = UE.LGUIBPLibrary
            .GetComponentInChildren(this.GetRootActor(), UE.TsUiHomeHelper_C.StaticClass(), !1)
            ?.GetOwner()) && (e = UE.LGUIBPLibrary.GetComponentInChildren(e, UE.UIButtonComponent
                .StaticClass(), !1)
            ?.GetRootComponent()) ? [e, e] : void 0
    }
}
exports.CyberPunkTaskView = CyberPunkTaskView;
//# sourceMappingURL=CyberPunkTaskView.js.map
