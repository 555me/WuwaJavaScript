"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DangoBrawlUtil = void 0;
const UE = require("ue");
Info_1 = require("../../../../../../Core/Common/Info");
TimerSystem_1 = require("../../../../../../Core/Timer/TimerSystem");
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
    static async WaitFrame()
    {
        return new Promise(e =>
        {
            TimerSystem_1.TimerSystem.Next(() =>
            {
                e()
            })
        })
    }
    static GetPanelPosKey(e)
    {
        return e.RowIndex + "," + e.ColIndex
    }
    static IsItemBlockSell(e)
    {
        return 0 < e && !0 === ConfigManager_1.ConfigManager.DangoBrawlConfig.GetDangoBrawlItemById(e)?.IsBlockSell
    }
    static GetSellPrice(e)
    {
        return e <= 0 ? 0 : (e = ConfigManager_1.ConfigManager.DangoBrawlConfig.GetDangoBrawlItemById(e)?.Price ?? 0, Math.floor(e / 2))
    }
    static async FinishSellAsync(e, a, t, r, n)
    {
        var i = ModelManager_1.ModelManager.DangoBrawlModel?.GetViewRegistry();
        o = i?.GetView(e);
        n && void 0 !== o && await o.PlaySellFlyAsync(t, r), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnDangoBrawlShopSold, e), i?.GetBackpackView()?.FlushCoinHold(a)
    }
    static BuildRetryHeartList(a, t; r = !1)
    {
        var n = [];
        for (let e = a - 1; 0 <= e; e--)
        {
            var i = r && e === t - 1;
            n.push(new DangoBrawlDefine_1.DangoBrawlRetryCountInfo(t > e, i))
        }
        return n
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
        for (const r of e.MyInfoList)
        {
            var t = r.Cev.v9n;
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
        for (const i of e.ShapeCells)
        {
            var r = i.X ?? 0;
            n = i.Y ?? 0;
            r > a && (a = r), n > t && (t = n)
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
        r = e.GetHeight();
        e = e.GetPivot();
        return {
            Left: a.X - e.X * t,
            Right: a.X + (1 - e.X) * t,
            Top: a.Y + (1 - e.Y) * r,
            Bottom: a.Y - e.Y * r
        }
    }
    static GetItemTopLeft(e)
    {
        if (e.IsValid()) return e = DangoBrawlUtil.GetUiBounds(e), new UE.Vector2D(e.Left, e.Top)
    }
    static SnapGridIndex(e, a)
    {
        e /= a;
        return Math.sign(e) * Math.round(Math.abs(e))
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
        let r = 0;
        n = 0;
        for (const w of DangoBrawlUtil.GetTemplatePanelPosList(e)) w.RowIndex > r && (r = w.RowIndex), w.ColIndex > n && (n = w.ColIndex);
        const i = r + 1;
        o = n + 1;
        var l;
        D = [];
        for (let e = 0; e < t.length; e++)
        {
            const g = t[e].RowIndex;
            f = t[e].ColIndex;
            D[e] = (l = void 0, (l = a) === DangoBrawlDefine_1.EDangoBrawlRotate.Direction90 ? new DangoBrawlInterface_1.PanelPos(f, i - 1 - g) : l === DangoBrawlDefine_1.EDangoBrawlRotate.Direction180 ? new DangoBrawlInterface_1.PanelPos(i - 1 - g, o - 1 - f) : l === DangoBrawlDefine_1.EDangoBrawlRotate.Direction270 ? new DangoBrawlInterface_1.PanelPos(o - 1 - f, g) : new DangoBrawlInterface_1.PanelPos(g, f))
        }
        return D
    }
    static RotatePanelPosList(e, a)
    {
        var e = DangoBrawlUtil.GetTemplateId(e);
        t = DangoBrawlUtil.GetTemplatePanelPosList(e);
        if (a === DangoBrawlDefine_1.EDangoBrawlRotate.Direction0) return t;
        let r = 0;
        n = 0;
        for (const w of t) w.RowIndex > r && (r = w.RowIndex), w.ColIndex > n && (n = w.ColIndex);
        const i = r + 1;
        o = n + 1;
        var l;
        D = [];
        for (let e = 0; e < t.length; e++)
        {
            const g = t[e].RowIndex;
            f = t[e].ColIndex;
            D[e] = (l = void 0, (l = a) === DangoBrawlDefine_1.EDangoBrawlRotate.Direction90 ? new DangoBrawlInterface_1.PanelPos(f, i - 1 - g) : l === DangoBrawlDefine_1.EDangoBrawlRotate.Direction180 ? new DangoBrawlInterface_1.PanelPos(i - 1 - g, o - 1 - f) : l === DangoBrawlDefine_1.EDangoBrawlRotate.Direction270 ? new DangoBrawlInterface_1.PanelPos(o - 1 - f, g) : new DangoBrawlInterface_1.PanelPos(g, f))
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
        r = a[0].ColIndex;
        n = t;
        i = r;
        for (let e = 1; e < a.length; e++)
        {
            var o = a[e];
            o.RowIndex < t && (t = o.RowIndex), o.ColIndex < r && (r = o.ColIndex), o.RowIndex > n && (n = o.RowIndex), o.ColIndex > i && (i = o.ColIndex)
        }
        return [t, r, n, i]
    }
    static GetBoundSize(e)
    {
        if (0 === e.length) return {
            RowSize: 0,
            ColSize: 0
        };
        let a = 0;
        t = 0;
        for (const r of e) r.RowIndex > a && (a = r.RowIndex), r.ColIndex > t && (t = r.ColIndex);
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
    static CalcGridSnapByPointer(e, a, t, r)
    {
        var n = DangoBrawlUtil.GetBoundSize(DangoBrawlUtil.RotatePanelPosList(a.ConfigId, a.Rotate));
        a = DangoBrawlUtil.PointerToItemCenter(t, a.DragAnchorOffset);
        a = new UE.Vector2D(a.X - n.ColSize * r / 2, a.Y + n.RowSize * r / 2);
        n = e.GetLGUISpaceAbsolutePosition();
        e = DangoBrawlUtil.SnapGridIndex(a.X - n.X, r);
        i = DangoBrawlUtil.SnapGridIndex(n.Y - a.Y, r);
        o = n.X + e * r - a.X;
        n = n.Y - i * r - a.Y;
        return {
            Pos: new DangoBrawlInterface_1.PanelPos(i, e),
            PointerTopLeft: a,
            CorrectedPointer: new UE.Vector2D(t.X + o, t.Y + n)
        }
    }
    static GetRotatedLeftTopPos(e, a, t, r)
    {
        var n, i;
        return a === t ? new DangoBrawlInterface_1.PanelPos(e.RowIndex, e.ColIndex) : (a = DangoBrawlUtil.GetBoundSize(DangoBrawlUtil.RotatePanelPosList(r, a)); r = DangoBrawlUtil.GetBoundSize(DangoBrawlUtil.RotatePanelPosList(r, t)); t = DangoBrawlUtil.CalculatePivot(a.RowSize, a.ColSize); n = DangoBrawlUtil.CalculatePivot(r.RowSize, r.ColSize); i = t.Y * a.RowSize - n.Y * r.RowSize; t = t.X * a.ColSize - n.X * r.ColSize, new DangoBrawlInterface_1.PanelPos(e.RowIndex + Math.round(i), e.ColIndex + Math.round(t)))
    }
    static RotateChildLeftTopAroundParent(e, a, t, r, n, i, o)
    {
        var l = (o - i + 4) % 4;
        if (0 == l) return new DangoBrawlInterface_1.PanelPos(e.RowIndex, e.ColIndex);
        var D = DangoBrawlUtil.GetBoundSize(DangoBrawlUtil.RotatePanelPosList(n, i));
        w = D.RowSize;
        D = D.ColSize;
        a = DangoBrawlUtil.GetBoundSize(DangoBrawlUtil.RotatePanelPosList(a, t));
        t = a.RowSize;
        a = a.ColSize;
        g = e.RowIndex - r.RowIndex;
        e = e.ColIndex - r.ColIndex;
        let f, B;
        B = 1 == l ? (f = e, w - g - t) : 2 == l ? (f = w - g - t, D - e - a) : (f = D - e - a, g);
        l = DangoBrawlUtil.GetRotatedLeftTopPos(r, i, o, n);
        return new DangoBrawlInterface_1.PanelPos(l.RowIndex + f, l.ColIndex + B)
    }
    static NextRotate(e)
    {
        return (e + 1) % 4
    }
    static RotateFollower(e, a, t, r, n; i = 0; o = 0)
    {
        var l = r !== n;
        D = l ? (e.MyRotation + n - r + 4) % 4 : e.MyRotation;
        l = l ? DangoBrawlUtil.RotateChildLeftTopAroundParent(e.MyLeftTopPos, e.MyConfigId, e.MyRotation, a, t, r, n) : e.MyLeftTopPos;
        return [new DangoBrawlInterface_1.PanelPos(l.RowIndex + i, l.ColIndex + o), D]
    }
    static ReparentMoveKeepWorld(e, a)
    {
        var t;
        e.IsValid() && a.IsValid() && (t = e.GetLGUISpaceAbsolutePosition(), e.K2_AttachToComponent(a, FNameUtil_1.FNameUtil.NONE, 0, 0, 0, !1); a = a.GetLGUISpaceAbsolutePosition(); e.SetUIRelativeLocation(new UE.Vector(t.X - a.X, t.Y - a.Y, 0)))
    }
    static ReparentMoveToRelative(e, a, t, r)
    {
        e.IsValid() && a.IsValid() && (e.K2_AttachToComponent(a, FNameUtil_1.FNameUtil.NONE, 0, 0, 0, !1); e.SetUIRelativeLocation(new UE.Vector(t, r, 0)))
    }
    static ReparentMoveToAbsolute(e, a, t, r)
    {
        e.IsValid() && a.IsValid() && (e.K2_AttachToComponent(a, FNameUtil_1.FNameUtil.NONE, 0, 0, 0, !1); a = a.GetLGUISpaceAbsolutePosition(); e.SetUIRelativeLocation(new UE.Vector(t - a.X, r - a.Y, 0)))
    }
    static GetConfigIdByItemUid(e)
    {
        var a = ActivityControllerHolder_1.ActivityControllerHolder.ActivityDangoBrawlController?.MyActivityData;
        if (void 0 !== a)
        {
            var t = a.BagpackData?.GetItem(e);
            if (void 0 !== t) return t.MyConfigId;
            for (const r of a.OpponentBackPackServerData.MyInfoList)
                if (r.Cev._z0 === e) return r.Cev.v9n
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
