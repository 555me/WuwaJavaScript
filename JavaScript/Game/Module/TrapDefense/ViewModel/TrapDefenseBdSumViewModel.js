"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.TrapDefenseBdSumViewModel = void 0;
class TrapDefenseBdSumViewModel
{

    constructor()
    {

        this.Model = void 0;
        this.JumpTabType = void 0;
        this.JumpBdBuffId = void 0;
        this.JumpBdId = void 0;
        this.IsInstance = !1;
        this.CurSelectBdBuffData = void 0;
        this.CurSelectBdData = void 0
    }
    static Create(t)
    {

        var e = new TrapDefenseBdSumViewModel;
        return e.Model = t, e
    }
    GetTabList()
    {

        return [
        {

            TabType: 0,
            TabNameKey: "TrapDefense_BdSumTab_BdProgress"
},
        {

            TabType: 1,
            TabNameKey: "TrapDefense_BdSumTab_BuffSum"
}]
    }
    GetBdListForProgress()
    {

        if (this.IsInstance)
        {

            var t = this.Model.GetCurInstToLevelData();
            if (t)
            {

                const e = t.GetShowBdList();
                return e.sort(this.SortBdProgress.bind(this)), e
            }
        }
        const e = this.Model.RougeModeData.BdDataListIgnoreZero;
        return e.sort(this.SortBdUnlock.bind(this)), e
    }
    SortBdProgress(t, e)
    {

        var s = t.GetCurrentActiveProgressNum();
        i = e.GetCurrentActiveProgressNum();
        return s !== i ? i - s : this.SortBdId(t, e)
    }
    SortBdUnlock(t, e)
    {

        return t.IsUnlock !== e.IsUnlock ? t.IsUnlock ? -1 : 1 : this.SortBdId(t, e)
    }
    SortBdId(t, e)
    {

        return t.Id - e.Id
    }
    GetBdListForBuffSum()
    {

        if (this.IsInstance)
        {

            const t = this.Model.RougeModeData.GetBdDataListIsActive();
            return t.sort(this.SortBdProgress.bind(this)), t
        }
        const t = this.Model.RougeModeData.BdDataList;
        return t.sort(this.SortBdUnlock.bind(this)), t
    }
    SetIsInstance(t)
    {

        this.IsInstance = t
    }
    SetSelectBdBuffData(t)
    {

        this.CurSelectBdBuffData = t
    }
    SetSelectBdData(t)
    {

        this.CurSelectBdData = t
    }
    SetJumpTabType(t)
    {

        this.JumpTabType = t
    }
    SetJumpBdId(t)
    {

        this.JumpBdId = t
    }
    IsShowBuffLockState(t)
    {

        return this.IsInstance ? !t.IsActive : !t.IsUnlock
    }
    OnViewClose()
    {

        this.CurSelectBdData = void 0;
        this.CurSelectBdBuffData = void 0;
        this.IsInstance = !1
    }
}
exports.TrapDefenseBdSumViewModel = TrapDefenseBdSumViewModel;
//# sourceMappingURL=TrapDefenseBdSumViewModel.js.map
