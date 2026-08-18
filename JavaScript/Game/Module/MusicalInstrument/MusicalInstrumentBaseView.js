"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.MusicalInstrumentKeyItem = exports.MusicalInstrumentBaseView = void 0;
const ControllerHolder_1 = require("../../Manager/ControllerHolder");
ModelManager_1 = require("../../Manager/ModelManager");
UiPanelBase_1 = require("../../Ui/Base/UiPanelBase");
UiViewBase_1 = require("../../Ui/Base/UiViewBase");
class MusicalInstrumentBaseView extends UiViewBase_1.UiViewBase
{
    constructor()
    {
        super(...arguments);
        this.QteCurrentIndex = 0;
        this.KeyItems = [];
        this.OnKeyItemPointerDown = (e, t) =>
        {
            void 0 !== this.GetSubModel()?.GetQteData() ? this.CheckQteSuccess(e, t) : this.PostAudioEventByIndex(e, t)
        }
    }
    OnQtePerformance(e, t, s)
    {}
    GetKeyItem(e, t)
    {
        return this.KeyItems[e]?.[t]
    }
    FocusCurrentQte()
    {
        var e = (this.GetSubModel()?.GetQteData()?.ItemDataList)?.[this.QteCurrentIndex];
        void 0 !== e && this.GetKeyItem(e.RowIndex, e.ColumnIndex)?.OnQteFocus(!0)
    }
    GetSubModel()
    {
        return ModelManager_1.ModelManager.MusicalInstrumentModel?.GetSubModel(this.GetMusicalInstrumentType())
    }
    GetSubController()
    {
        return ControllerHolder_1.ControllerHolder.MusicalInstrumentController.GetSubController(this.GetMusicalInstrumentType())
    }
    CheckQteSuccess(e, t)
    {
        var s;
        r = this.GetSubModel()?.GetQteData();
        r && (s = r.ItemDataList; this.QteCurrentIndex >= s.length || (e === (r = r.ItemDataList[this.QteCurrentIndex]).RowIndex && t === r.ColumnIndex ? (r.Finished = !0; r.IsFocus = !1; this.GetKeyItem(e, t)?.OnQteFocus(!1); this.GetKeyItem(e, t)?.OnQtePerformance(!0); this.OnQtePerformance(e, t, !0); this.QteCurrentIndex++; this.QteCurrentIndex >= s.length ? this.GetSubController()?.OnQteCompleted() : ((r = s[this.QteCurrentIndex]).IsFocus = !0; this.GetKeyItem(r.RowIndex, r.ColumnIndex)?.OnQteFocus(!0))) : (this.GetKeyItem(e, t)?.OnQtePerformance(!1); this.OnQtePerformance(e, t, !1))))
    }
    Exit()
    {
        ControllerHolder_1.ControllerHolder.MusicalInstrumentController.Exit(
        {
            Type: this.GetMusicalInstrumentType()
        })
    }
}
exports.MusicalInstrumentBaseView = MusicalInstrumentBaseView;
class MusicalInstrumentKeyItem extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this.RowIndex = 0;
        this.ColumnIndex = 0;
        this.OnPointerDownCallback = void 0
    }
    OnQteFocus(e)
    {}
    OnQtePerformance(e)
    {}
}
exports.MusicalInstrumentKeyItem = MusicalInstrumentKeyItem;
//# sourceMappingURL=MusicalInstrumentBaseView.js.map
