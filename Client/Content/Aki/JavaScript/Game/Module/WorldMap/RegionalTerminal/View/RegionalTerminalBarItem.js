"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RegionalTerminalBarItem = void 0;
const UE = require("ue"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    LevelSequencePlayer_1 = require("../../../Common/LevelSequencePlayer"),
    MapUtil_1 = require("../../../Map/MapUtil"),
    GenericScrollViewNew_1 = require("../../../Util/ScrollView/GenericScrollViewNew"),
    RegionalTerminalBarGameplayItem_1 = require("./RegionalTerminalBarGameplayItem");
class RegionalTerminalBarItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.SPe = void 0, this.BXm = void 0, this.kXm = !1, this.qXm = !1, this.OXm = !1, this.GXm = !1, this.U0n = !1, this.FXm = !1, this.ShowMode = 1, this.Dwn = [], this.NXm = (e, i) => {
            this.VXm(), this._Oe()
        }, this.Pgf = e => {
            "Close" === e && this._Oe(), this.U0n = !1
        }, this.Wpu = (e, i) => {
            var t = this.BXm?.GetGenericLayout()?.GetUiAnimController();
            t && (t.AnimName = i, t.Play())
        }, this.HXm = () => {
            return new RegionalTerminalBarGameplayItem_1.RegionalTerminalBarGameplayItem
        }, this.jXm = () => {
            this.U0n || (this.OXm = !0, ModelManager_1.ModelManager.RegionalTerminalModel.BarFoldState = this.OXm, this.SPe.StopSequenceByKey("Start", !0), this.U0n = !0, this.SPe.PlayOrReplaySequenceByName("Close"))
        }, this.$Xm = () => {
            var e;
            this.GXm ? this.U0n || (this.OXm = !1, ModelManager_1.ModelManager.RegionalTerminalModel.BarFoldState = this.OXm, this._Oe(), this.SPe.StopSequenceByKey("Close", !0), this.U0n = !0, this.SPe.PlayOrReplaySequenceByName("Start"), 0 < (e = this.BXm.GetScrollItemList()).length && ControllerHolder_1.ControllerHolder.UiNavigationNewController.SetNavigationFocusForView(e[0].GetRootItem())) : ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("Terminal_Area_UnlockTip")
        }, this.WXm = () => {
            ControllerHolder_1.ControllerHolder.RegionalTerminalController.OpenTerminalOverviewView()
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
            [2, this.jXm],
            [7, this.$Xm],
            [5, this.WXm]
        ]
    }
    OnStart() {
        this.SPe = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem), this.SPe.BindSequenceCloseEvent(this.Pgf), this.RootActor.OnSequencePlayEvent.Bind(this.Wpu), this.BXm = new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(0), this.HXm), this.VXm(), this.GetItem(8).SetUIActive(!this.GXm);
        var e = this.OpenParam;
        void 0 !== e?.IsUnfold ? this.OXm = !this.GXm || !e.IsUnfold : this.OXm = !this.GXm || ModelManager_1.ModelManager.RegionalTerminalModel.BarFoldState, this._Oe()
    }
    BeforeShow() {
        this.VXm(), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.RegionalTerminalGameplayPinUpdate, this.NXm)
    }
    BeforeHide() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.RegionalTerminalGameplayPinUpdate, this.NXm)
    }
    VXm() {
        let e = ModelManager_1.ModelManager.AreaModel.AreaInfo;
        if (!e) {
            var i = MapUtil_1.MapUtil.GetWorldMapLevelOneAreaId();
            if (!(e = i ? ConfigManager_1.ConfigManager.AreaConfig.GetAreaInfo(i) : e)) return
        }
        i = ModelManager_1.ModelManager.AreaModel.GetAllAreaIdInheritable(e);
        this.Dwn = ModelManager_1.ModelManager.RegionalTerminalModel.GetGameplayDataList(i, e.CountryId), this.FXm = 0 < this.Dwn.length, this.FXm && (this.GXm = !0, this.BXm.RefreshByData(this.Dwn)), this.qXm = !1, this.kXm = !1;
        for (const t of ModelManager_1.ModelManager.RegionalTerminalModel.GameplayDataMap.values())
            if (this.Dwn.includes(t)) t.GetRedDotState() && (this.qXm = !0);
            else if (t.GetShowState() && (this.GXm = !0, t.GetRedDotState())) {
            this.kXm = !0;
            break
        }
        this.BNe()
    }
    _Oe() {
        this.GetButton(2).RootUIComp.SetUIActive(!this.OXm), this.GetButton(5).RootUIComp.SetUIActive(!this.OXm), this.GetButton(7).RootUIComp.SetUIActive(this.OXm), this.GetScrollViewWithScrollbar(0).RootUIComp.SetUIActive(this.FXm && !this.OXm)
    }
    BNe() {
        this.GetItem(6).SetUIActive(this.kXm), this.GetItem(9).SetUIActive(this.qXm || this.kXm)
    }
    IsAvailableShow() {
        return 1 === this.ShowMode
    }
    GetGuideUiItemAndUiItemForShowEx(e) {
        if (0 !== e.length && "BarItem" === e[0]) {
            var i = Number(e[1]);
            for (let e = 0; e < this.Dwn.length; e++) {
                var t = this.Dwn[e];
                if (t.Id === i) return (t = this.BXm?.GetGenericLayout()?.GetLayoutItemByIndex(e)?.GetRootItem()) ? [t, t] : void 0
            }
        }
    }
}
exports.RegionalTerminalBarItem = RegionalTerminalBarItem;
//# sourceMappingURL=RegionalTerminalBarItem.js.map