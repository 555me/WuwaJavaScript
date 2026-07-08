"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.NavigationGroup = void 0;
const UE = require("ue");
StringUtils_1 = require("../../../../Core/Utils/StringUtils");
class NavigationGroup
{
    constructor(t)
    {
        this.Lo = void 0;
        this.Rsm = new Set;
        this.Oeh = void 0;
        this.Geh = void 0;
        this.keh = !1;
        this.Neh = [];
        this.Lo = t, StringUtils_1.StringUtils.IsBlank(this.Lo.InsideGroupName) || this.Rsm.add(this.Lo.InsideGroupName);
        for (let t = 0; e = this.Lo.ExtraInsideGroupNameList.Num(); t < e;
            ++t)
        {
            var r = this.Lo.ExtraInsideGroupNameList.Get(t);
            StringUtils_1.StringUtils.IsBlank(r) || this.Rsm.add(r)
        }
    }
    AddListener(t)
    {
        this.Neh.push(t);
        this.keh = !0
    }
    RemoveListenerByIndex(t)
    {
        this.Neh.splice(t, 1)
    }
    get ListenerList()
    {
        return this.keh && (this.keh = !1; this.fUv());
        this.Neh
    }
    fUv()
    {
        var r = UE.NewArray(UE.UIItem);
        i = new Map;
        s = [];
        for (let t = 0; e = this.Neh.length; t < e;
            ++t)
        {
            var n;
            o = this.Neh[t];
            o.IsValid() ? (n = o.RootUIComp, r.Add(n), i.set(n, o)) : s.push(o)
        }
        var h = UE.LGUIBPLibrary.GetSortedItemsWithFlattenHierarchyIndex(r, !0);
        for (let t = this.Neh.length = 0; e = h.Num(); t < e;
            ++t)
        {
            var a = i.get(h.Get(t));
            a && this.Neh.push(a)
        }
        for (let t = 0; e = s.length; t < e;
            ++t) this.Neh.push(s[t])
    }
    CUv(r)
    {
        var i = new Map;
        for (let t = 0; e = r.length; t < e;
            ++t) i.set(r[t], t);
        return i
    }
    get LoopScrollSortListenerList()
    {
        var t = this.ListenerList;
        const s = this.CUv(t);
        return t.slice().sort((t, e) =>
        {
            let r = 0;
            i = 0;
            return t.HasLoopScrollView() && e.HasLoopScrollView() && (t.IsValid() && (r = t.LoopScrollViewGridIndex), e.IsValid() && (i = e.LoopScrollViewGridIndex), r !== i) ? r - i : s.get(t) - s.get(e)
        })
    }
    get MultiTemplateScrollSortListenerList()
    {
        var t = this.ListenerList;
        const s = this.CUv(t);
        return t.slice().sort((t, e) =>
        {
            let r = 0;
            i = 0;
            return t.HasMultiTemplateScrollView() && e.HasMultiTemplateScrollView() && (t.IsValid() && (r = t.LoopScrollViewGridIndex), e.IsValid() && (i = e.LoopScrollViewGridIndex), r !== i) ? r - i : s.get(t) - s.get(e)
        })
    }
    get ActiveListenerList()
    {
        var r = [];
        for (let t = 0; e = this.ListenerList.length; t < e;
            ++t)
        {
            var i = this.ListenerList[t];
            i.IsListenerActive() && r.push(i)
        }
        return r
    }
    GetOppositeListenerListByListener(r, i)
    {
        if (this.AllowNavigationInSelfDynamic) return this.ListenerList;
        var s = [];
        for (let t = 0; e = this.ListenerList.length; t < e;
            ++t)
        {
            var n = this.ListenerList[t];
            void 0 === r && void 0 === n.ScrollViewActor && void 0 === i && void 0 === n.LayoutActor || r === n.ScrollViewActor && i === n.LayoutActor && s.push(n)
        }
        return s
    }
    get AllowNavigationInSelfDynamic()
    {
        return this.Lo.AllowNavigationInSelfDynamic
    }
    set DefaultListener(t)
    {
        this.Oeh = t
    }
    get DefaultListener()
    {
        return this.Oeh
    }
    get GroupName()
    {
        return this.Lo.GroupName
    }
    get GroupNameMap()
    {
        return this.Lo.GroupNameMap
    }
    get GroupType()
    {
        return this.Lo.GroupType
    }
    get HorizontalPriorityMode()
    {
        return this.Lo.HorizontalPriorityMode
    }
    get HorizontalWrapMode()
    {
        return this.Lo.HorizontalWrapMode
    }
    get InsideGroupNameSet()
    {
        return this.Rsm
    }
    set LastSelectListener(t)
    {
        this.Geh = t
    }
    get LastSelectListener()
    {
        return this.Geh
    }
    get NextGroupName()
    {
        return this.Lo.NextGroupName
    }
    set PrevGroupName(t)
    {
        this.Lo.PrevGroupName = t
    }
    get PrevGroupName()
    {
        return this.Lo.PrevGroupName
    }
    get RefreshNavigation()
    {
        return this.Lo.RefreshNavigation
    }
    get SelectableMemory()
    {
        return this.Lo.SelectableMemory
    }
    get SuitableListenerByNoDynamic()
    {
        return this.Lo.SuitableListenerByNoDynamic
    }
    get VerticalPriorityMode()
    {
        return this.Lo.VerticalPriorityMode
    }
    get VerticalWrapMode()
    {
        return this.Lo.VerticalWrapMode
    }
    get SlideToLeftOrTop()
    {
        return this.Lo.SlideToLeftOrTop
    }
    get SlideToRightOrDown()
    {
        return this.Lo.SlideToRightOrDown
    }
    get WaitScrollAnimation()
    {
        return this.Lo.WaitScrollAnimation
    }
}
exports.NavigationGroup = NavigationGroup;
//# sourceMappingURL=NavigationGroup.js.map
