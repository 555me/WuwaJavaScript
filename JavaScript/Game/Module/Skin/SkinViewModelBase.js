"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.ViewModelBase = void 0;
class ViewModelBase
{

    constructor()
    {

        this.DataMap = new Map;
        this.CallbackList = []
    }
    SetData(t, s, e)
    {

        this.DataMap.set(t, s), e || this.Notify(t)
    }
    GetData(t)
    {

        return this.DataMap.get(t)
    }
    Bind(t)
    {

        this.CallbackList.includes(t) || this.CallbackList.push(t)
    }
    UnBind(t)
    {

        t = this.CallbackList.indexOf(t); -
        1 !== t && this.CallbackList.splice(t, 1)
    }
    Clear()
    {

        this.CallbackList = []
    }
    Notify(s)
    {

        this.CallbackList.forEach(t =>
        {

            t(s)
        })
    }
}
exports.ViewModelBase = ViewModelBase;
//# sourceMappingURL=SkinViewModelBase.js.map
