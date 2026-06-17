"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RegionalTerminalBarItem = void 0;
const UE = require("ue"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    LevelSequencePlayer_1 = require("../../../Common/LevelSequencePlayer"),
    LogReportDefine_1 = require("../../../LogReport/LogReportDefine"),
    GenericScrollViewNew_1 = require("../../../Util/ScrollView/GenericScrollViewNew"),
    RegionalTerminalBarGameplayItem_1 = require("./RegionalTerminalBarGameplayItem");
class RegionalTerminalBarItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.SPe = void 0, this.rJm = void 0, this.oJm = !1, this.nJm = !1, this.sJm = !1,
            this.aJm = !1, this.U0n = !1, this.hJm = !1, this.ShowMode = 0, this.Dwn = [], this.lJm = () => {
                this._Jm(), this._Oe()
            }, this.H1g = () => {
                this._Jm(), this._Oe(), !this.sJm && this.hJm && (this.SPe.StopSequenceByKey("Close", !0), this
                    .U0n = !0, this.SPe.PlayOrReplaySequenceByName("Start"))
            }, this.YCf = e => {
                "Close" === e && this._Oe(), this.U0n = !1
            }, this.Wpu = (e, t) => {
                var i = this.rJm?.GetGenericLayout()
                    ?.GetUiAnimController();
                i && (i.AnimName = t, i.Play())
            }, this.uJm = () => {
                return new RegionalTerminalBarGameplayItem_1.RegionalTerminalBarGameplayItem
            }, this.cJm = () => {
                var e;
                this.U0n || ((e = new LogReportDefine_1.AreaTerminalOpenLogEvent)
                    .i_type = 2, ControllerHolder_1.ControllerHolder.LogReportController.LogReport(e), this
                    .sJm = !0, ModelManager_1.ModelManager.RegionalTerminalModel.BarFoldState = this.sJm,
                    this.SPe.StopSequenceByKey("Start", !0), this.U0n = !0, this.SPe
                    .PlayOrReplaySequenceByName("Close"))
            }, this.dJm = () => {
                var e;
                this.aJm ? this.U0n || ((e = new LogReportDefine_1.AreaTerminalOpenLogEvent)
                        .i_type = 1, ControllerHolder_1.ControllerHolder.LogReportController.LogReport(e), this
                        .sJm = !1, ModelManager_1.ModelManager.RegionalTerminalModel.BarFoldState = this.sJm,
                        this._Oe(), this.SPe.StopSequenceByKey("Close", !0), this.U0n = !0, this.SPe
                        .PlayOrReplaySequenceByName("Start"), 0 < (e = this.rJm.GetScrollItemList())
                        .length && ControllerHolder_1.ControllerHolder.UiNavigationNewController
                        .SetNavigationFocusForView(e[0].GetRootItem())) : ControllerHolder_1.ControllerHolder
                    .ScrollingTipsController.ShowTipsByTextId("Terminal_Area_UnlockTip")
            }, this.mJm = () => {
                ControllerHolder_1.ControllerHolder.LogReportController.LogReport(new LogReportDefine_1
                        .AreaTerminalOpenSettingsLogEvent), ControllerHolder_1.ControllerHolder
                    .RegionalTerminalController.OpenTerminalOverviewView()
            }, this.SetWorldMapSelfShow = e => {
                this.ShowMode = e
            }, this.RefreshWorldMapSelfShow = e => {
                this.SetUiActive(this.IsAvailableShow())
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIScrollViewWithScrollbarComponent],
            [1, UE.UIItem],
            [2, UE.UIButtonComponent],
            [3, UE.UIItem],
            [4, UE.UIItem],
            [5, UE.UIButtonComponent],
            [6, UE.UIItem],
            [7, UE.UIButtonComponent],
            [8, UE.UIItem],
            [9, UE.UIItem]
        ], this.BtnBindInfo = [
            [2, this.cJm],
            [7, this.dJm],
            [5, this.mJm]
        ]
    }
    OnStart() {
        this.SPe = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem), this.SPe
            .BindSequenceCloseEvent(this.YCf), this.RootActor.OnSequencePlayEvent.Bind(this.Wpu), this.rJm =
            new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(0), this.uJm), this
            ._Jm(), this.GetItem(8)
            .SetUIActive(!this.aJm);
        var e = this.OpenParam;
        void 0 !== e?.IsUnfold ? this.sJm = !this.aJm || !e.IsUnfold : this.sJm = !this.aJm || ModelManager_1
            .ModelManager.RegionalTerminalModel.BarFoldState, this._Oe()
    }
    BeforeShow() {
        this._Jm(), this._Oe(), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName
            .RegionalTerminalGameplayPinUpdate, this.lJm), EventSystem_1.EventSystem.Add(EventDefine_1
            .EEventName.AreaMapGroupIdChanged, this.H1g)
    }
    BeforeHide() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.RegionalTerminalGameplayPinUpdate, this.lJm),
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.AreaMapGroupIdChanged, this.H1g)
    }
    _Jm() {
        this.Dwn = ModelManager_1.ModelManager.RegionalTerminalModel.GetGameplayDataList(), this.hJm = 0 < this
            .Dwn.length, this.hJm && (this.aJm = !0, this.rJm.RefreshByData(this.Dwn)), this.nJm = !1, this
            .oJm = !1;
        for (const e of ModelManager_1.ModelManager.RegionalTerminalModel.GameplayDataMap.values())
            if (this.Dwn.includes(e)) e.GetRedDotState() && (this.nJm = !0);
            else if (e.GetShowState() && (this.aJm = !0, e.GetRedDotState())) {
            this.oJm = !0;
            break
        }
        this.BNe()
    }
    _Oe() {
        this.GetButton(2)
            .RootUIComp.SetUIActive(!this.sJm), this.GetButton(5)
            .RootUIComp.SetUIActive(!this.sJm), this.GetButton(7)
            .RootUIComp.SetUIActive(this.sJm), this.GetScrollViewWithScrollbar(0)
            .RootUIComp.SetUIActive(this.hJm && !this.sJm)
    }
    BNe() {
        this.GetItem(6)
            .SetUIActive(this.oJm), this.GetItem(9)
            .SetUIActive(this.nJm || this.oJm)
    }
    IsAvailableShow() {
        return 0 === this.ShowMode
    }
    GetGuideUiItemAndUiItemForShowEx(e) {
        if (0 !== e.length && "BarItem" === e[0]) {
            var t = Number(e[1]);
            for (let e = 0; e < this.Dwn.length; e++) {
                var i = this.Dwn[e];
                if (i.Id === t) return (i = this.rJm?.GetGenericLayout()
                    ?.GetLayoutItemByIndex(e)
                    ?.GetRootItem()) ? [i, i] : void 0
            }
        }
    }
}
exports.RegionalTerminalBarItem = RegionalTerminalBarItem;
//# sourceMappingURL=RegionalTerminalBarItem.js.map
