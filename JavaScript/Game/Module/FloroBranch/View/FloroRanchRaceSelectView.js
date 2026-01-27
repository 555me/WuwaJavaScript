"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FloroRanchRaceSelectView = void 0;
const UE = require("ue"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    LocalStorage_1 = require("../../../Common/LocalStorage"),
    LocalStorageDefine_1 = require("../../../Common/LocalStorageDefine"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiViewBase_1 = require("../../../Ui/Base/UiViewBase"),
    ScrollingTipsController_1 = require("../../ScrollingTips/ScrollingTipsController"),
    GenericLayout_1 = require("../../Util/Layout/GenericLayout"),
    LguiUtil_1 = require("../../Util/LguiUtil"),
    FloroRanchRaceCardItem_1 = require("./Item/FloroRanchRaceCardItem");
class FloroRanchRaceSelectView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.YEu = [], this.zEu = [], this.XAu = 0, this.JEu = 0, this.ZEu = void 0, this.eIu = e => {
            for (const t of this.YEu)
                if (t === e) return !0;
            return !1
        }, this.GZt = e => {
            var t;
            this.YEu.length === this.JEu ? (ScrollingTipsController_1.ScrollingTipsController.ShowTipsByTextId("Farm_RaceLock"), this.ZEu.GetLayoutItemByKey(e)?.SetToggleState(!1)) : (-1 !== (t = this.zEu.indexOf(e)) ? this.zEu.splice(t, 1) : (this.YEu.length + this.zEu.length === this.JEu && (t = this.zEu.shift(), this.ZEu.GetLayoutItemByKey(t)?.SetToggleState(!1)), this.zEu.push(e)), this.RefreshSelectedNum())
        }, this.tIu = () => {
            var e = new FloroRanchRaceCardItem_1.FloroRanchRaceCardItem;
            return e.IsFixedRace = this.eIu, e.OnToggleCallBack = this.GZt, e
        }, this.tWt = () => {
            var e = [...this.YEu, ...this.zEu],
                t = (EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.FloroRanchRaceRedDot, e), LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.FloroRanchSelectedRaceIds) ?? new Map);
            t.set(this.XAu, e), LocalStorage_1.LocalStorage.SetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.FloroRanchSelectedRaceIds, t), this.CloseMe()
        }, this.AMo = () => {
            var e = this.OpenParam;
            EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.FloroRanchRaceRedDot, e.SelectedRaceIds), this.CloseMe()
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIHorizontalLayout],
            [1, UE.UIItem],
            [2, UE.UIText],
            [3, UE.UIButtonComponent],
            [5, UE.UIButtonComponent]
        ], this.BtnBindInfo = [
            [3, this.tWt],
            [5, this.AMo]
        ]
    }
    async OnBeforeStartAsync() {
        var e = this.OpenParam,
            t = (this.XAu = e.Id, e.RaceList),
            t = (this.JEu = t.length, this.YEu = t.filter(e => 0 !== e), e.SelectedRaceIds.filter(e => 0 !== e)),
            e = (this.zEu = t?.filter(e => !this.YEu.includes(e)) ?? [], this.RefreshSelectedNum(), this.ZEu = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(0), this.tIu), ModelManager_1.ModelManager.FloroRanchModel.GetActivityData().GetFloroRanchRaceDataList());
        await this.ZEu.RefreshByDataAsync(e, !0);
        for (const r of t) {
            var i = this.ZEu.GetLayoutItemByKey(r);
            i?.SetToggleState(!0), i?.SetEquippedPanelVisible(!0)
        }
    }
    RefreshSelectedNum() {
        var e = this.YEu.length + this.zEu.length;
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(2), "FloroRanchRaceSelectedNum", e, this.JEu), this.GetButton(3).SetSelfInteractive(e === this.JEu)
    }
}
exports.FloroRanchRaceSelectView = FloroRanchRaceSelectView;
//# sourceMappingURL=FloroRanchRaceSelectView.js.map