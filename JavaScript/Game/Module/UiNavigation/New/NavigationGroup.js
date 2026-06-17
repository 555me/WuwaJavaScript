"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.NavigationGroup = void 0;
const StringUtils_1 = require("../../../../Core/Utils/StringUtils");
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
        this.Jo1 = (t, e) =>
        {

            let i = 0;
            r = 0;
            return t.IsValid() && (i = t.RootUIComp.flattenHierarchyIndex), e.IsValid() && (r = e.RootUIComp.flattenHierarchyIndex);
            i === r || i < r ? -1 : 1
        };
        this.Lo = t, StringUtils_1.StringUtils.IsBlank(this.Lo.InsideGroupName) || this.Rsm.add(this.Lo.InsideGroupName);
        for (let t = 0; e = this.Lo.ExtraInsideGroupNameList.Num(); t < e;
            ++t)
        {

            var i = this.Lo.ExtraInsideGroupNameList.Get(t);
            StringUtils_1.StringUtils.IsBlank(i) || this.Rsm.add(i)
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

        return this.keh && (this.keh = !1; this.Neh.sort(this.Jo1));
        this.Neh
    }
    get LoopScrollSortListenerList()
    {

        return this.ListenerList.slice().sort((t, e) =>
        {

            let i = 0;
            r = 0;
            return t.HasLoopScrollView() && e.HasLoopScrollView() && (t.IsValid() && (i = t.LoopScrollViewGridIndex), e.IsValid() && (r = e.LoopScrollViewGridIndex), i !== r) ? i - r : this.Jo1(t, e)
        })
    }
    get MultiTemplateScrollSortListenerList()
    {

        return this.ListenerList.slice().sort((t, e) =>
        {

            let i = 0;
            r = 0;
            return t.HasMultiTemplateScrollView() && e.HasMultiTemplateScrollView() && (t.IsValid() && (i = t.LoopScrollViewGridIndex), e.IsValid() && (r = e.LoopScrollViewGridIndex), i !== r) ? i - r : this.Jo1(t, e)
        })
    }
    get ActiveListenerList()
    {

        var i = [];
        for (let t = 0; e = this.ListenerList.length; t < e;
            ++t)
        {

            var r = this.ListenerList[t];
            r.IsListenerActive() && i.push(r)
        }
        return i
    }
    GetOppositeListenerListByListener(i, r)
    {

        if (this.AllowNavigationInSelfDynamic) return this.ListenerList;
        var s = [];
        for (let t = 0; e = this.ListenerList.length; t < e;
            ++t)
        {

            var n = this.ListenerList[t];
            void 0 === i && void 0 === n.ScrollViewActor && void 0 === r && void 0 === n.LayoutActor || i === n.ScrollViewActor && r === n.LayoutActor && s.push(n)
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
