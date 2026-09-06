"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DangoBrawlUtil = void 0;
const UE = require("ue");
Info_1 = require("../../../../../../Core/Common/Info");
FNameUtil_1 = require("../../../../../../Core/Utils/FNameUtil");
Vector2D_1 = require("../../../../../../Core/Utils/Math/Vector2D");
EventDefine_1 = require("../../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../../Common/Event/EventSystem");
ConfigManager_1 = require("../../../../../Manager/ConfigManager");
ModelManager_1 = require("../../../../../Manager/ModelManager");
InputMappingsDefine_1 = require("../../../../../Ui/InputDistribute/InputMappingsDefine");
LguiUtil_1 = require("../../../../Util/LguiUtil");
ActivityControllerHolder_1 = require("../../../ActivityControllerHolder");
DangoBrawlDefine_1 = require("../DangoBrawlDefine");
DangoBrawlInterface_1 = require("../DangoBrawlInterface");
class DangoBrawlUtil
{
    static IsItemBlockSell(e)
    {
        return 0 < e && !0 === ConfigManager_1.ConfigManager.DangoBrawlConfig.GetDangoBrawlItemById(e)?.IsBlockSell
    }
    static GetSellPrice(e)
    {
        return e <= 0 ? 0 : (e = ConfigManager_1.ConfigManager.DangoBrawlConfig.GetDangoBrawlItemById(e)?.Price ?? 0, Math.floor(e / 2))
    }
    static async FinishSellAsync(e, a, t, n, r)
    {
        var o = ModelManager_1.ModelManager.DangoBrawlModel?.GetViewRegistry();
        i = o?.GetView(e);
        r && void 0 !== i && await i.PlaySellFlyAsync(t, n), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnDangoBrawlShopSold, e), o?.GetBackpackView()?.FlushCoinHold(a)
    }
    static BuildRetryHeartList(a, t; n = !1)
    {
        var r = [];
        for (let e = a - 1; 0 <= e; e--)
        {
            var o = n && e === t - 1;
            r.push(new DangoBrawlDefine_1.DangoBrawlRetryCountInfo(t > e, o))
        }
        return r
    }
    static IsValidDragInput(e)
    {
        return 0 === e.mouseButtonType && (!Info_1.Info.IsInTouch() || e.pointerID === InputMappingsDefine_1.touchIdMappings.Touch1)
    }
    static GetTemplateId(e)
    {
        e = ConfigManager_1.ConfigManager.DangoBrawlConfig.GetDangoBrawlItemById(e);
        return void 0 !== e ? e.ShapeTemplateId : DangoBrawlDefine_1.DangoBrawlConst.UnvalidId
    }
    static GetBackpackCurCost(e)
    {
        let a = 0;
        for (const n of e.MyInfoList)
        {
            var t = n.Cev.v9n;
            t = ConfigManager_1.ConfigManager.DangoBrawlConfig.GetDangoBrawlItemById(t);
            a += t?.Cost ?? 0
        }
        return a
    }
    static GetTemplateType(e)
    {
        e = ConfigManager_1.ConfigManager.DangoBrawlConfig.GetTemplateConfigById(e);
        return void 0 !== e && "Item" === e.SubType ? DangoBrawlDefine_1.EDangoBrawlTemplateType.Item : DangoBrawlDefine_1.EDangoBrawlTemplateType.Bag
    }
    static GetTemplateBoundSize(e)
    {
        e = ConfigManager_1.ConfigManager.DangoBrawlConfig.GetTemplateConfigById(e);
        if (void 0 === e?.ShapeCells || 0 === e.ShapeCells.length) return 0;
        let a = 0;
        t = 0;
        for (const o of e.ShapeCells)
        {
            var n = o.X ?? 0;
            r = o.Y ?? 0;
            n > a && (a = n), r > t && (t = r)
        }
        return (a + 1) * (t + 1)
    }
    static GetTemplatePanelPosList(e)
    {
        var a = ConfigManager_1.ConfigManager.DangoBrawlConfig.GetTemplateConfigById(e);
        if (void 0 === a?.ShapeCells) return [];
        var t = [];
        for (let e = 0; e < a.ShapeCells.length; e++) t[e] = new DangoBrawlInterface_1.PanelPos(a.ShapeCells[e].Y ?? 0, a.ShapeCells[e].X ?? 0);
        return t
    }
    static GetTemplateStarPanelPosList(e)
    {
        var a = ConfigManager_1.ConfigManager.DangoBrawlConfig.GetTemplateConfigById(e);
        if (void 0 === a?.StarCells) return [];
        var t = [];
        for (let e = 0; e < a.StarCells.length; e++) t[e] = new DangoBrawlInterface_1.PanelPos(a.StarCells[e].Y ?? 0, a.StarCells[e].X ?? 0);
        return t
    }
    static CalculatePivot(e, a)
    {
        return e === a || Math.abs(e - a) % 2 == 0 ? new UE.Vector2D(.5, .5) : a % 2 == 1 ? new UE.Vector2D((a / 2 - .5) / a, .5) : new UE.Vector2D(.5, (e / 2 - .5) / e)
    }
    static CalculateMovedItemPos(e; a = void 0)
    {
        return void 0 === a ? new DangoBrawlInterface_1.PanelPos(e.RowIndex, e.ColIndex) : new DangoBrawlInterface_1.PanelPos(e.RowIndex - a.RowIndex, e.ColIndex - a.ColIndex)
    }
    static GetUiBounds(e)
    {
        var a = e.GetLGUISpaceAbsolutePosition();
        t = e.GetWidth();
        n = e.GetHeight();
        e = e.GetPivot();
        return {
            Left: a.X - e.X * t,
            Right: a.X + (1 - e.X) * t,
            Top: a.Y + (1 - e.Y) * n,
            Bottom: a.Y - e.Y * n
        }
    }
    static GetItemTopLeft(e)
    {
        if (e.IsValid()) return e = DangoBrawlUtil.GetUiBounds(e), new UE.Vector2D(e.Left, e.Top)
    }
    static PanelPosToLguiTopLeft(e, a, t)
    {
        e = e.GetLGUISpaceAbsolutePosition();
        return new UE.Vector2D(e.X + t.ColIndex * a, e.Y - t.RowIndex * a)
    }
    static RotateStarPanelPosList(e, a)
    {
        var e = DangoBrawlUtil.GetTemplateId(e);
        t = DangoBrawlUtil.GetTemplateStarPanelPosList(e);
        if (a === DangoBrawlDefine_1.EDangoBrawlRotate.Direction0) return t;
        let n = 0;
        r = 0;
        for (const g of DangoBrawlUtil.GetTemplatePanelPosList(e)) g.RowIndex > n && (n = g.RowIndex), g.ColIndex > r && (r = g.ColIndex);
        const o = n + 1;
        i = r + 1;
        var l;
        D = [];
        for (let e = 0; e < t.length; e++)
        {
            const w = t[e].RowIndex;
            f = t[e].ColIndex;
            D[e] = (l = void 0, (l = a) === DangoBrawlDefine_1.EDangoBrawlRotate.Direction90 ? new DangoBrawlInterface_1.PanelPos(f, o - 1 - w) : l === DangoBrawlDefine_1.EDangoBrawlRotate.Direction180 ? new DangoBrawlInterface_1.PanelPos(o - 1 - w, i - 1 - f) : l === DangoBrawlDefine_1.EDangoBrawlRotate.Direction270 ? new DangoBrawlInterface_1.PanelPos(i - 1 - f, w) : new DangoBrawlInterface_1.PanelPos(w, f))
        }
        return D
    }
    static RotatePanelPosList(e, a)
    {
        var e = DangoBrawlUtil.GetTemplateId(e);
        t = DangoBrawlUtil.GetTemplatePanelPosList(e);
        if (a === DangoBrawlDefine_1.EDangoBrawlRotate.Direction0) return t;
        let n = 0;
        r = 0;
        for (const g of t) g.RowIndex > n && (n = g.RowIndex), g.ColIndex > r && (r = g.ColIndex);
        const o = n + 1;
        i = r + 1;
        var l;
        D = [];
        for (let e = 0; e < t.length; e++)
        {
            const w = t[e].RowIndex;
            f = t[e].ColIndex;
            D[e] = (l = void 0, (l = a) === DangoBrawlDefine_1.EDangoBrawlRotate.Direction90 ? new DangoBrawlInterface_1.PanelPos(f, o - 1 - w) : l === DangoBrawlDefine_1.EDangoBrawlRotate.Direction180 ? new DangoBrawlInterface_1.PanelPos(o - 1 - w, i - 1 - f) : l === DangoBrawlDefine_1.EDangoBrawlRotate.Direction270 ? new DangoBrawlInterface_1.PanelPos(i - 1 - f, w) : new DangoBrawlInterface_1.PanelPos(w, f))
        }
        return D
    }
    static PointerToLgui(e)
    {
        var a = new Vector2D_1.Vector2D;
        return LguiUtil_1.LguiUtil.ConvertPointerPositionToLguiPosition(e, a), new UE.Vector2D(a.X, a.Y)
    }
    static GetPanelPosBound(a)
    {
        if (0 === a.length) return [0, 0, 0, 0];
        let t = a[0].RowIndex;
        n = a[0].ColIndex;
        r = t;
        o = n;
        for (let e = 1; e < a.length; e++)
        {
            var i = a[e];
            i.RowIndex < t && (t = i.RowIndex), i.ColIndex < n && (n = i.ColIndex), i.RowIndex > r && (r = i.RowIndex), i.ColIndex > o && (o = i.ColIndex)
        }
        return [t, n, r, o]
    }
    static GetBoundSize(e)
    {
        if (0 === e.length) return {
            RowSize: 0,
            ColSize: 0
        };
        let a = 0;
        t = 0;
        for (const n of e) n.RowIndex > a && (a = n.RowIndex), n.ColIndex > t && (t = n.ColIndex);
        return {
            RowSize: a + 1,
            ColSize: t + 1
        }
    }
    static GetFxScale(e; a = DangoBrawlDefine_1.EDangoBrawlRotate.Direction0)
    {
        var
        {
            RowSize: e,
            ColSize: a
        } = DangoBrawlUtil.GetBoundSize(DangoBrawlUtil.RotatePanelPosList(e, a));
        return new UE.Vector(a * DangoBrawlDefine_1.DangoBrawlConst.FxScalePerCell, e * DangoBrawlDefine_1.DangoBrawlConst.FxScalePerCell, 1)
    }
    static GetBenchDisplayRotate(e; a = DangoBrawlDefine_1.EDangoBrawlRotate.Direction0)
    {
        var
        {
            RowSize: e,
            ColSize: t
        } = DangoBrawlUtil.GetBoundSize(DangoBrawlUtil.RotatePanelPosList(e, a));
        return e > DangoBrawlDefine_1.DangoBrawlConst.BenchRotateRowThreshold && t <= DangoBrawlDefine_1.DangoBrawlConst.BenchRotateRowThreshold ? (a + 1) % 4 : a
    }
    static GetShadowOffset(e)
    {
        return (e = e) === DangoBrawlDefine_1.EDangoBrawlRotate.Direction0 ? new UE.Vector2D(10, -5) : e === DangoBrawlDefine_1.EDangoBrawlRotate.Direction90 ? new UE.Vector2D(5, 10) : e === DangoBrawlDefine_1.EDangoBrawlRotate.Direction180 ? new UE.Vector2D(-10, 5) : e === DangoBrawlDefine_1.EDangoBrawlRotate.Direction270 ? new UE.Vector2D(-5, -10) : new UE.Vector2D(10, -5)
    }
    static PointerToItemCenter(e, a)
    {
        return new UE.Vector2D(e.X - a.X, e.Y + a.Y)
    }
    static GetRotatedLeftTopPos(e, a, t, n)
    {
        var r, o;
        return a === t ? new DangoBrawlInterface_1.PanelPos(e.RowIndex, e.ColIndex) : (a = DangoBrawlUtil.GetBoundSize(DangoBrawlUtil.RotatePanelPosList(n, a)); n = DangoBrawlUtil.GetBoundSize(DangoBrawlUtil.RotatePanelPosList(n, t)); t = DangoBrawlUtil.CalculatePivot(a.RowSize, a.ColSize); r = DangoBrawlUtil.CalculatePivot(n.RowSize, n.ColSize); o = t.Y * a.RowSize - r.Y * n.RowSize; t = t.X * a.ColSize - r.X * n.ColSize, new DangoBrawlInterface_1.PanelPos(e.RowIndex + Math.round(o), e.ColIndex + Math.round(t)))
    }
    static RotateChildLeftTopAroundParent(e, a, t, n, r, o, i)
    {
        var l = (i - o + 4) % 4;
        if (0 == l) return new DangoBrawlInterface_1.PanelPos(e.RowIndex, e.ColIndex);
        var D = DangoBrawlUtil.GetBoundSize(DangoBrawlUtil.RotatePanelPosList(r, o));
        g = D.RowSize;
        D = D.ColSize;
        a = DangoBrawlUtil.GetBoundSize(DangoBrawlUtil.RotatePanelPosList(a, t));
        t = a.RowSize;
        a = a.ColSize;
        w = e.RowIndex - n.RowIndex;
        e = e.ColIndex - n.ColIndex;
        let f, B;
        B = 1 == l ? (f = e, g - w - t) : 2 == l ? (f = g - w - t, D - e - a) : (f = D - e - a, w);
        l = DangoBrawlUtil.GetRotatedLeftTopPos(n, o, i, r);
        return new DangoBrawlInterface_1.PanelPos(l.RowIndex + f, l.ColIndex + B)
    }
    static NextRotate(e)
    {
        return (e + 1) % 4
    }
    static RotateFollower(e, a, t, n, r; o = 0; i = 0)
    {
        var l = n !== r;
        D = l ? (e.MyRotation + r - n + 4) % 4 : e.MyRotation;
        l = l ? DangoBrawlUtil.RotateChildLeftTopAroundParent(e.MyLeftTopPos, e.MyConfigId, e.MyRotation, a, t, n, r) : e.MyLeftTopPos;
        return [new DangoBrawlInterface_1.PanelPos(l.RowIndex + o, l.ColIndex + i), D]
    }
    static ReparentMoveKeepWorld(e, a)
    {
        var t;
        e.IsValid() && a.IsValid() && (t = e.GetLGUISpaceAbsolutePosition(), e.K2_AttachToComponent(a, FNameUtil_1.FNameUtil.NONE, 0, 0, 0, !1); a = a.GetLGUISpaceAbsolutePosition(); e.SetUIRelativeLocation(new UE.Vector(t.X - a.X, t.Y - a.Y, 0)))
    }
    static ReparentMoveToRelative(e, a, t, n)
    {
        e.IsValid() && a.IsValid() && (e.K2_AttachToComponent(a, FNameUtil_1.FNameUtil.NONE, 0, 0, 0, !1); e.SetUIRelativeLocation(new UE.Vector(t, n, 0)))
    }
    static ReparentMoveToAbsolute(e, a, t, n)
    {
        e.IsValid() && a.IsValid() && (e.K2_AttachToComponent(a, FNameUtil_1.FNameUtil.NONE, 0, 0, 0, !1); a = a.GetLGUISpaceAbsolutePosition(); e.SetUIRelativeLocation(new UE.Vector(t - a.X, n - a.Y, 0)))
    }
    static GetConfigIdByItemUid(e)
    {
        var a = ActivityControllerHolder_1.ActivityControllerHolder.ActivityDangoBrawlController?.MyActivityData;
        if (void 0 !== a)
        {
            var t = a.BagpackData?.GetItem(e);
            if (void 0 !== t) return t.MyConfigId;
            for (const n of a.OpponentBackPackServerData.MyInfoList)
                if (n.Cev._z0 === e) return n.Cev.v9n
        }
        return DangoBrawlDefine_1.DangoBrawlConst.UnvalidId
    }
    static ShouldTriggerItemUIEffect(e, a)
    {
        e = DangoBrawlUtil.GetConfigIdByItemUid(e);
        if (e === DangoBrawlDefine_1.DangoBrawlConst.UnvalidId) return !1;
        var e = ConfigManager_1.ConfigManager.DangoBrawlConfig.GetDangoBrawlItemById(e);
        if (void 0 === e) return !1;
        const t = e.UIAnimShowType;
        return (e = t) === DangoBrawlDefine_1.EDangoBrawlUIItemAnimType.Weapon ? a === DangoBrawlDefine_1.EDangoBrawlUIEffectSource.Skill : e === DangoBrawlDefine_1.EDangoBrawlUIItemAnimType.Buff ? a === DangoBrawlDefine_1.EDangoBrawlUIEffectSource.BuffChange || a === DangoBrawlDefine_1.EDangoBrawlUIEffectSource.BuffTick : (e === DangoBrawlDefine_1.EDangoBrawlUIItemAnimType.Grayable || e === DangoBrawlDefine_1.EDangoBrawlUIItemAnimType.Direct) && a === DangoBrawlDefine_1.EDangoBrawlUIEffectSource.EffectShow
    }
    static IsBagItemByUid(e)
    {
        e = DangoBrawlUtil.GetConfigIdByItemUid(e);
        return e === DangoBrawlDefine_1.DangoBrawlConst.UnvalidId || ConfigManager_1.ConfigManager.DangoBrawlConfig.GetItemConfigTypeById(e) === DangoBrawlDefine_1.EDangoBrawlItemType.Bag
    }
}
exports.DangoBrawlUtil = DangoBrawlUtil;
//# sourceMappingURL=DangoBrawlUtil.js.map
