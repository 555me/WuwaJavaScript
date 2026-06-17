"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.SeekTraceController = void 0;
const Log_1 = require("../../../Core/Common/Log");
Protocol_1 = require("../../../Core/Define/Net/Protocol");
ControllerBase_1 = require("../../../Core/Framework/ControllerBase");
IAction_1 = require("../../../UniverseEditor/Interface/IAction");
ControllerHolder_1 = require("../../Manager/ControllerHolder");
ModelManager_1 = require("../../Manager/ModelManager");
ConfirmBoxDefine_1 = require("../../Module/ConfirmBox/ConfirmBoxDefine");
UiManager_1 = require("../../Ui/UiManager");
SeekTraceDefine_1 = require("./SeekTraceDefine");
SeekTraceModel_1 = require("./SeekTraceModel");
DEFAULT_PANEL_SIZE = 8;
class SeekTraceController extends ControllerBase_1.ControllerBase
{

    static OpenSeekTrace(e, r, o)
    {

        var a = ModelManager_1.ModelManager.SeekTraceModel;
        t = (a.Config = e).BoardConfig.BoardSize;
        t ? (a.PanelWidth = t?.X ?? DEFAULT_PANEL_SIZE; a.PanelHeight = t?.Y ?? DEFAULT_PANEL_SIZE; a.IconType = e.ImageResourceType; a.CurrentInteractEntityId = r; a.RemainUiAfterCompletion = e.RemainUiAfterCompletion ?? !1; a.ItemDataList = new Array; a.EnableGridList = []; a.SelectedStartFilledIndexSet = new Set; a.IndexToItemMap = new Map; a.PreSelectedIndexToItemsMap = new Map; a.ItemToPreSelectedIndexSetMap = new Map; a.MainItemMap = new Map; a.OnSeekTraceFinish = o; this.Jrd(), UiManager_1.UiManager.OpenView("SeekTraceStartView")) : Log_1.Log.CheckError() && Log_1.Log.Error("LevelPlay", 48, "SeekTrace初始化失败，缺少面板大小配置")
    }
    static ResetSeekTrace(e)
    {

        const o = ModelManager_1.ModelManager.SeekTraceModel;
        a = (o.ResetTimes++, () =>
        {

            this.Jrd(), e()
        });
        var t = o.Config?.MaxStepRewardRule;
        if (t)
        {

            var i = o.ResetTimes;
            let e = 0;
            r = 0;
            for (const c of t)
            {

                var n = c.RestartCount;
                n <= i && n > r && (e = c.AddStep; r = n)
            }
            o.AddStep === e ? a() : ((t = new ConfirmBoxDefine_1.ConfirmBoxDataNew(366)).FunctionMap.set(1, a), t.FunctionMap.set(2, () =>
            {

                o.AddStep = e, a()
            }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(t))
        }
        else a()
    }
    static FinishSeekTrace()
    {

        var e = ModelManager_1.ModelManager.SeekTraceModel;
        r = e.GameFinishResult;
        r && ControllerHolder_1.ControllerHolder.GeneralLogicTreeController.RequestFinishUiGameplay(Protocol_1.Aki.Protocol.h3s.Proto_TraceTracing, ""), e.OnSeekTraceFinish?.(r);
        e.IsGameFinish = !1;
        e.GameFinishResult = !1;
        e.Config = void 0;
        e.PanelWidth = 0;
        e.PanelHeight = 0;
        e.ResetTimes = 0;
        e.IconType = IAction_1.ETraceTracingImageType.Type1;
        e.RemainUiAfterCompletion = !1;
        e.OnSeekTraceFinish = void 0;
        e.StepLimit = 0;
        e.AddStep = 0;
        e.ItemDataList = void 0;
        e.EnableGridList = void 0;
        e.SelectedItem = void 0;
        e.SelectedStartPosition = void 0;
        e.SelectedStartFilledIndexSet = void 0;
        e.IndexToItemMap = void 0;
        e.PreSelectedIndexToItemsMap = void 0;
        e.ItemToPreSelectedIndexSetMap = void 0;
        e.MainItemMap = void 0
    }
    static Jrd()
    {

        var e = ModelManager_1.ModelManager.SeekTraceModel;
        r = e.Config;
        if (r)
        {

            e.StepLimit = r.StepLimit + e.AddStep;
            var a = e.ItemDataList;
            t = e.EnableGridList;
            i = e.IndexToItemMap;
            o = e.PreSelectedIndexToItemsMap;
            n = e.MainItemMap;
            c = (e.IsGameFinish = !1; e.GameFinishResult = !1; e.SelectedItem = void 0; a.length = 0; t.length = 0, i.clear(), o.clear(), n.clear(), e.PanelWidth);
            f = r.BoardConfig.Grids;
            for (let o = 0; o < f.length; o++)
            {

                var l, s;
                v = f[o];
                let e = !0;
                r = 0;
                switch (v)
                {

                    case IAction_1.ETraceTracingGridType.Block:
                        e = !1;
                        break;
                    case IAction_1.ETraceTracingGridType.Empty:
                        break;
                    case IAction_1.ETraceTracingGridType.Chess1:
                        r = 3;
                        break;
                    case IAction_1.ETraceTracingGridType.Chess2:
                        r = 1;
                        break;
                    case IAction_1.ETraceTracingGridType.Chess3:
                        r = 2
                }
                t.push(e), v !== IAction_1.ETraceTracingGridType.Block && v !== IAction_1.ETraceTracingGridType.Empty && ((v = new SeekTraceModel_1.SeekTraceItemData).ItemType = r; l = o % c; s = Math.floor(o / c), v.BasePosition[0] = l, v.BasePosition[1] = s, v.FilledIndexSet.add(o), v.FilledPositionOffsetList.push([0, 0]), a.push(v), i.set(o, v))
            }
            for (const _ of a)
                if (_.IsValid)
                {

                    if (1 !== _.FilledPositionOffsetList.length) return void(Log_1.Log.CheckError() && Log_1.Log.Error("LevelPlay", 48, "SeekTrace数据初始化失败，已填充数量错误"));
                    this.Zrd(_, _.BasePosition), 1 < _.FilledPositionOffsetList.length && n.set(_.ItemType, _)
                }
        }
        else Log_1.Log.CheckError() && Log_1.Log.Error("LevelPlay", 48, "SeekTrace初始化失败，缺少配置")
    }
    static Zrd(o, e)
    {

        var r = ModelManager_1.ModelManager.SeekTraceModel;
        a = r.PanelWidth;
        t = r.PanelHeight;
        i = r.EnableGridList;
        n = r.IndexToItemMap;
        c = r.PreSelectedIndexToItemsMap;
        f = r.ItemToPreSelectedIndexSetMap;
        l = o.ItemType;
        s = o.BasePosition;
        v = i.length;
        for (const A of SeekTraceDefine_1.preSelectedOffsetList)
        {

            var _ = [e[0] + A[0], e[1] + A[1]];
            d = _[0];
            M = _[1];
            if (!(d < 0 || a <= d || M < 0 || t <= M))
            {

                M = M * a + d;
                if (!(v <= M))
                    if (i[M])
                    {

                        d = n.get(M);
                        if (d && d.ItemType === l)
                        {

                            if (d !== o && d.IsValid)
                            {

                                var u = s[0];
                                S = s[1];
                                g = d.BasePosition[0];
                                k = d.BasePosition[1];
                                for (const L of d.FilledPositionOffsetList)
                                {

                                    var I = g + L[0];
                                    C = k + L[1];
                                    T = C * a + I;
                                    o.FilledIndexSet.add(T), o.FilledPositionOffsetList.push([I - u, C - S]), n.set(T, o)
                                }
                                this.eod(d);
                                this.Zrd(o, _)
                            }
                        }
                        else
                        {

                            let e = c.get(M);
                            r = (e || (e = new Set, c.set(M, e)), f.get(o));
                            r || (r = new Set, f.set(o, r)), e.add(o), r.add(M)
                        }
                    }
            }
        }
    }
    static SelectItem(e)
    {

        var r = ModelManager_1.ModelManager.SeekTraceModel;
        if (r.SelectedItem) return !1;
        var o = r.IndexToItemMap;
        const a = e[1] * r.PanelWidth + e[0];
        e = o.get(a);
        if (!e) return !1;
        var t = r.MainItemMap.get(e.ItemType);
        if (t && e !== t) return !1;
        var t = (r.SelectedItem = e).BasePosition;
        i = (r.SelectedStartPosition = [t[0], t[1]], r.SelectedStartFilledIndexSet);
        i.clear();
        for (const a of e.FilledIndexSet) i.add(a), o.delete(a);
        return !0
    }
    static MoveSelectedItem(e)
    {

        var r = ModelManager_1.ModelManager.SeekTraceModel;
        o = r.SelectedItem;
        if (o)
        {

            var a = r.PanelWidth;
            t = r.PanelHeight;
            i = e[0];
            n = e[1];
            o.BasePosition[0] = i, o.BasePosition[1] = n, o.FilledIndexSet.clear();
            for (const l of o.FilledPositionOffsetList)
            {

                var c = i + l[0];
                f = n + l[1];
                let e = 0 <= c && c < a && 0 <= f && f < t ? f * a + c : -1;
                o.FilledIndexSet.add(e)
            }
        }
    }
    static CheckCanPlaceSelectedItem()
    {

        var e = ModelManager_1.ModelManager.SeekTraceModel;
        r = e.SelectedItem;
        if (!r) return 1;
        var o = e.EnableGridList;
        a = e.IndexToItemMap;
        t = e.PanelWidth;
        i = e.PanelHeight;
        n = r.BasePosition;
        c = n[0];
        f = n[1];
        for (const u of r.FilledPositionOffsetList)
        {

            var l = c + u[0];
            s = f + u[1];
            if (l < 0 || t <= l || s < 0 || i <= s) return 2
        }
        let v = !1;
        var _ = r.ItemType;
        d = e.PreSelectedIndexToItemsMap;
        for (const S of r.FilledIndexSet)
        {

            if (!o[S]) return 3;
            if (a.has(S)) return 4;
            if (!v)
            {

                var M = d.get(S);
                if (M)
                    for (const g of M)
                        if (g !== r && g.IsValid && g.ItemType === _)
                        {

                            v = !0;
                            break
                        }
            }
        }
        return v ? 0 : 5
    }
    static PlaceSelectedItem()
    {

        var e = ModelManager_1.ModelManager.SeekTraceModel;
        r = e.SelectedItem;
        if (!r) return 1;
        var o = r.BasePosition;
        a = o[0];
        t = o[1];
        o = e.SelectedStartPosition;
        o = a === o[0] && t === o[1];
        i = this.CheckCanPlaceSelectedItem();
        if (!o && 0 !== i) return i;
        var n = e.PanelWidth;
        c = e.IndexToItemMap;
        for (const k of r.FilledIndexSet) c.set(k, r);
        if (o) e.SelectedItem = void 0;
        else
        {

            var f = r.ItemType;
            l = e.PreSelectedIndexToItemsMap;
            for (const I of r.FilledIndexSet)
            {

                var s = l.get(I);
                if (s)
                    for (const C of s)
                        if (C.IsValid && C.ItemType === f && C !== r)
                        {

                            var v = C.BasePosition[0];
                            _ = C.BasePosition[1];
                            for (const T of C.FilledPositionOffsetList)
                            {

                                var d = v + T[0];
                                M = _ + T[1];
                                u = M * n + d;
                                r.FilledIndexSet.add(u), r.FilledPositionOffsetList.push([d - a, M - t]), c.set(u, r)
                            }
                            this.eod(C)
                        }
            }
            if (1 < r.FilledPositionOffsetList.length) e.MainItemMap.set(f, r);
            else
            {

                i = e.ItemToPreSelectedIndexSetMap.get(r);
                if (i)
                {

                    for (const A of i) l.get(A)?.delete(r);
                    e.ItemToPreSelectedIndexSetMap.delete(r)
                }
                this.Zrd(r, r.BasePosition)
            }
            e.SelectedItem = void 0, e.StepLimit--;
            var o = e.ItemDataList;
            S = new Set;
            for (const L of o)
                if (L.IsValid)
                {

                    var g = L.ItemType;
                    if (S.has(g)) return e.StepLimit <= 0 && (e.IsGameFinish = !0; e.GameFinishResult = !1), 0;
                    S.add(g)
                } e.IsGameFinish = !0;
            e.GameFinishResult = !0
        }
        return 0
    }
    static eod(e)
    {

        e.BasePosition[0] = 0, e.BasePosition[1] = 0;
        e.FilledPositionOffsetList.length = 0, e.FilledIndexSet.clear();
        e.IsValid = !1
    }
}
exports.SeekTraceController = SeekTraceController;
//# sourceMappingURL=SeekTraceController.js.map
