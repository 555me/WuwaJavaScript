"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.TouchUiEditViewModel = void 0;
class TouchUiEditViewModel
{

    static SetCurrentSelectedItem(t)
    {

        (this.UVi = t) && this.NotifySelectedItemChange(t)
    }
    static GetCurrentSelectedItem()
    {

        return this.UVi
    }
    static AddTouchFingerData(t)
    {

        var e = t.GetFingerIndex();
        this.mgt.set(e, t)
    }
    static RemoveTouchFingerData(t)
    {

        t = t.GetFingerIndex();
        this.mgt.delete(t)
    }
    static GetTouchFingerData(t)
    {

        return this.mgt.get(t)
    }
    static GetTouchFingerDataCount()
    {

        return this.mgt.size
    }
    static SetRootItem(t)
    {

        this.xTt = t
    }
    static GetRootItem()
    {

        return this.xTt
    }
    static AddDelegateOnSelectedItemChange(t)
    {

        this.wQu.push(t)
    }
    static RemoveDelegateOnSelectedItemChange(t)
    {

        t = this.wQu.indexOf(t); -
        1 !== t && this.wQu.splice(t, 1)
    }
    static NotifySelectedItemChange(e)
    {

        this.UVi === e && this.wQu.forEach(t =>
        {

            t(e)
        })
    }
}(exports.TouchUiEditViewModel = TouchUiEditViewModel).UVi = void 0;
TouchUiEditViewModel.xTt = void 0;
TouchUiEditViewModel.mgt = new Map;
TouchUiEditViewModel.wQu = [];
//# sourceMappingURL=TouchUiEditViewModel.js.map
