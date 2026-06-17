"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.HonamiStoryDiscardBackpackPanel = void 0;
const UE = require("ue"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    HonamiStoryUtil_1 = require("../../HonamiStoryUtil"),
    HonamiStoryBackpackPanelBase_1 = require("./HonamiStoryBackpackPanelBase");
class HonamiStoryDiscardBackpackPanel extends HonamiStoryBackpackPanelBase_1.HonamiStoryBackpackPanelBase {
    constructor() {
        super(...arguments), this._Cd = [], this.uCd = void 0
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UIItem],
            [5, UE.UIItem]
        ]
    }
    OnStart() {
        if (this._Cd.length = 0, this.GetItem(0)
            ?.SetUIActive(!1), this.GetItem(3)
            ?.SetUIActive(!1), HonamiStoryUtil_1.HonamiStoryUtil.CheckInHonamiStoryDungeon()) {
            this._Cd.push({
                NotActive: this.GetItem(4),
                Active: this.GetItem(5)
            }), HonamiStoryUtil_1.HonamiStoryUtil.IsMobileView() && this._Cd.push({
                NotActive: this.GetItem(1),
                Active: this.GetItem(2)
            });
            for (const t of this._Cd) t.Active.SetUIActive(!1), t.NotActive.SetUIActive(!0)
        }
    }
    OnDragBegin(t, e) {
        var i;
        return !HonamiStoryUtil_1.HonamiStoryUtil.CheckInHonamiStoryDungeon() || (i = ModelManager_1
            .ModelManager.HonamiStoryModel.GetBackPackData(3)) && void 0 !== i.GetItemDataByInstanceId(e
            .GetIncId(), !1) || (this.GetItem(3)
            ?.SetUIActive(!0), this.GetItem(0)
            ?.SetUIActive(HonamiStoryUtil_1.HonamiStoryUtil.IsMobileView())), !0
    }
    OnDragEnd(t, e) {
        if (HonamiStoryUtil_1.HonamiStoryUtil.CheckInHonamiStoryDungeon()) {
            var i = ModelManager_1.ModelManager.HonamiStoryModel.GetBackPackData(3);
            if (!i || void 0 === i.GetItemDataByInstanceId(e.GetIncId(), !1)) {
                for (const a of this._Cd) a.Active.SetUIActive(!1), a.NotActive.SetUIActive(!0);
                this.GetItem(3)
                    ?.SetUIActive(!1), this.GetItem(0)
                    ?.SetUIActive(!1)
            }
        }
    }
    OnHover(t, e) {
        t = this.cCd(t);
        0 !== e.StartOperateBackpack.GetBackpackType() && 2 !== e.StartOperateBackpack.GetBackpackType() && t &&
            this.uCd !== t && (this.uCd = t, this.uCd.Active.SetUIActive(!0), this.uCd.NotActive.SetUIActive(!
                1))
    }
    OnHoverEnd() {
        this.uCd && (this.uCd.Active.SetUIActive(!1), this.uCd.NotActive.SetUIActive(!0), this.uCd = void 0)
    }
    CheckDragItemInViewport(t) {
        for (const e of this._Cd)
            if (HonamiStoryUtil_1.HonamiStoryUtil.CheckEventDataInItemViewport(t, e.Active, !0)) return !0;
        return !1
    }
    GetBackpackType() {
        return 4
    }
    GetUpdateInfoInSameBackpack(t, e) {}
    GetUpdateInfoInSendBackpack(t, e, i) {}
    GetUpdateInfoInReceiveBackpack(t, e, i) {}
    GetExchangeItemSet(t, e) {
        return new Set
    }
    OnBackpackLogicStateChange(t) {}
    GetUpdateContextEffectGridItems(t) {
        return []
    }
    cCd(t) {
        for (const e of this._Cd)
            if (HonamiStoryUtil_1.HonamiStoryUtil.CheckEventDataInItemViewport(t, e.Active, !0)) return e
    }
}
exports.HonamiStoryDiscardBackpackPanel = HonamiStoryDiscardBackpackPanel;
//# sourceMappingURL=HonamiStoryDiscardBackpackPanel.js.map
