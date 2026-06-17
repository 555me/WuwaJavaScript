"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.EncirclePlayDataManager = exports.LimitWall = void 0;
const Log_1 = require("../../../../../Core/Common/Log");
EncircleHexType_1 = require("../../../../../Core/Define/Config/SubType/EncircleHexType");
StringUtils_1 = require("../../../../../Core/Utils/StringUtils");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
EncirclePlayLevelController_1 = require("./EncirclePlayLevelController");
EncircleUtils_1 = require("./EncircleUtils");
LIMIT_WALL_ID = 5;
class HexMap
{

    constructor()
    {

        this.NTg = void 0;
        this.ona = void 0;
        this.nna = void 0;
        this.jTg = {

            UpLeft:
            {

                PosX: -1,
                PosY: -1
            },
            UpRight:
            {

                PosX: 1,
                PosY: -1
            },
            Left:
            {

                PosX: -2,
                PosY: 0
            },
            Right:
            {

                PosX: 2,
                PosY: 0
            },
            DownLeft:
            {

                PosX: -1,
                PosY: 1
            },
            DownRight:
            {

                PosX: 1,
                PosY: 1
            }
        }
    }
    GetHexes()
    {

        return this.NTg
    }
    SetHexes(e)
    {

        this.NTg = e
    }
    Clear()
    {

        this.NTg = void 0;
        this.ona = void 0;
        this.nna = void 0
    }
    GetWidth()
    {

        return this.ona
    }
    GetHeight()
    {

        return this.nna
    }
    SetWidth(e)
    {

        this.ona = e
    }
    SetHeight(e)
    {

        this.nna = e
    }
    SetHex(e, t)
    {

        this.NTg.set(EncircleUtils_1.EncircleUtils.HexPosToKey(e), t)
    }
    GetHex(e)
    {

        return this.NTg.get(EncircleUtils_1.EncircleUtils.HexPosToKey(e))
    }
    CheckCanAddObstacle(e)
    {

        return this.GetHex(e)?.Type === EncircleHexType_1.EncircleHexType.Plain
    }
    CheckInTrap(e, t)
    {

        t = this.GetHex(t);
        t && t.Type === EncircleHexType_1.EncircleHexType.Trap && (e.BeTrapped = !0; t.Type = EncircleHexType_1.EncircleHexType.Plain; this.SetHex(e.Pos, t))
    }
    IsValidPos(e)
    {

        return 0 <= e.PosX && e.PosX < this.ona && 0 <= e.PosY && e.PosY < this.nna
    }
    GetAllHexes()
    {

        return Array.from(this.NTg.values())
    }
    $Tg(e)
    {

        return 0 <= e.PosX && e.PosX < 2 * this.ona && 0 <= e.PosY && e.PosY < this.nna
    }
    IsBoundary(e)
    {

        return 0 === e.PosX || 1 === e.PosX || e.PosX === 2 * this.ona - 3 || e.PosX === 2 * this.ona - 2 || 0 === e.PosY || e.PosY === this.nna - 1
    }
    WTg(e)
    {

        return this.NTg.get(EncircleUtils_1.EncircleUtils.HexPosToKey(e))?.Type === EncircleHexType_1.EncircleHexType.Wall || this.NTg.get(EncircleUtils_1.EncircleUtils.HexPosToKey(e))?.Type === EncircleHexType_1.EncircleHexType.InitialWall || this.NTg.get(EncircleUtils_1.EncircleUtils.HexPosToKey(e))?.Type === EncircleHexType_1.EncircleHexType.DifficultyWall
    }
    ixg(e)
    {

        return this.NTg.get(EncircleUtils_1.EncircleUtils.HexPosToKey(e))?.Type === EncircleHexType_1.EncircleHexType.LimitWall || this.NTg.get(EncircleUtils_1.EncircleUtils.HexPosToKey(e))?.Type === EncircleHexType_1.EncircleHexType.Monster
    }
    QTg(e)
    {

        var t = this.jTg;
        return 1 === e ? [t.UpLeft, t.UpRight, t.Left, t.Right, t.DownLeft, t.DownRight] : [t.DownRight, t.DownLeft, t.Right, t.Left, t.UpRight, t.UpLeft]
    }
    GetOptimalEscapeRoutes(e)
    {

        var t = this.QTg(e.Priority);
        e = e.Pos;
        let i = [];
        r = [];
        var s, n, l;
        o = new Map;
        h = EncircleUtils_1.EncircleUtils.HexPosToKey(e);
        for (o.set(h, void 0), i.push(e); 0 < i.length || 0 < r.length;)
        {

            if (0 === i.length && (i = r; r = []); s = i.shift(); this.IsBoundary(s)) return this.KTg(o, s);
            for (const c of t) n = {

                PosX: s.PosX + c.PosX,
                PosY: s.PosY + c.PosY
            };
            l = EncircleUtils_1.EncircleUtils.HexPosToKey(n), !this.$Tg(n) || o.has(l) || this.WTg(n) || ((this.ixg(n) ? r : i).push(n), o.set(l, s))
        }
    }
    KTg(e, t)
    {

        var i = [];
        let r = t;
        for (; r;)
        {

            i.push(r);
            var s = EncircleUtils_1.EncircleUtils.HexPosToKey(r);
            r = e.get(s)
        }
        return i.reverse()
    }
    AddObstacle(e)
    {

        this.ChangeMapType(e, EncircleHexType_1.EncircleHexType.Wall)
    }
    ChangeMapType(e, t)
    {

        var i = this.GetHex(e);
        i.Type = t;
        this.SetHex(e, i)
    }
}
class MapMonster
{

    constructor(e, t, i)
    {

        this.dch = void 0;
        this.XTg = void 0;
        this.YTg = !1;
        this.rVg = !1;
        this.cui = 1;
        this.dch = e;
        this.XTg = t;
        this.cui = i
    }
    get Priority()
    {

        return this.cui
    }
    get Pos()
    {

        return this.dch
    }
    set Pos(e)
    {

        this.dch = e
    }
    get BeTrapped()
    {

        return this.YTg
    }
    set BeTrapped(e)
    {

        this.YTg = e
    }
    get BeCaught()
    {

        return this.rVg
    }
    set BeCaught(e)
    {

        this.rVg = e
    }
    get MapItemId()
    {

        return this.XTg
    }
    set MapItemId(e)
    {

        this.XTg = e
    }
}
class LimitWall
{

    constructor(e, t)
    {

        this.dch = void 0;
        this.JTg = 0;
        this.dch = e;
        this.JTg = t
    }
    get Pos()
    {

        return this.dch
    }
    set Pos(e)
    {

        this.dch = e
    }
    get LimitRound()
    {

        return this.JTg
    }
    set LimitRound(e)
    {

        this.JTg = e
    }
}
exports.LimitWall = LimitWall;
class EncirclePlayDataManager
{

    constructor()
    {

        this.zTg = new HexMap;
        this.sFg = 0;
        this.oVg = 0;
        this.VTg = [];
        this.HTg = void 0
    }
    InitHexMap(e)
    {

        var i = ConfigManager_1.ConfigManager.ActivityEncircleConfig?.GetEncircleMap(e);
        r = this.ebg(i);
        s = i.length;
        n = new Map;
        l = [];
        o = new Map;
        for (let t = 0; t < s; t++)
            for (let e = 0; e < r; e++)
            {

                var h, c, a;
                _ = EncircleUtils_1.EncircleUtils.PlanePosToHexPos(e, t);
                p = this.aFg(i, t, e);
                void 0 !== p && (a = {

                    HexPos: _,
                    Type: h = ConfigManager_1.ConfigManager.ActivityEncircleConfig?.GetMapItemType(p),
                    MapId: p
                }; c = EncircleUtils_1.EncircleUtils.HexPosToKey(_), n.set(c, a); h === EncircleHexType_1.EncircleHexType.Monster && (a = parseInt(ConfigManager_1.ConfigManager.ActivityEncircleConfig.GetMapItemMemo(p)), l.push(new MapMonster(_, p, a))); h === EncircleHexType_1.EncircleHexType.LimitWall) && (a = parseInt(ConfigManager_1.ConfigManager.ActivityEncircleConfig.GetMapItemMemo(p)), o.set(c, new LimitWall(_, a)))
            }
        return this.zTg.SetHexes(n);
        this.zTg.SetHeight(s);
        this.zTg.SetWidth(r);
        this.VTg = l;
        this.HTg = o, n
    }
    ebg(e)
    {

        let t = 1;
        if (!e) return 0;
        for (; !this.ibg(e, t);) t += 1;
        return t - 1
    }
    GetLimitWall(e)
    {

        return this.HTg?.get(e)
    }
    ibg(e, t)
    {

        let i = !0;
        var r = this.rbg(t);
        if (e.length <= 0) return !0;
        if (!(r in e[0])) return !0;
        for (const s of e) 0 < s[r].length && (i = !1);
        return i
    }
    aFg(e, t, i)
    {

        e = e[t][this.rbg(i + 1)];
        if (Array.isArray(e) && 0 !== e.length) return e[Math.min(EncirclePlayLevelController_1.EncirclePlayLevelController.GetInstance().GetCurrentDifficulty(), e.length - 1)]
    }
    rbg(e)
    {

        return StringUtils_1.StringUtils.Format("Column{

            0
        }
        ",e.toString())
    }
    GetMapHeight()
    {

        return this.zTg.GetHeight()
    }
    GetMapWidth()
    {

        return this.zTg.GetWidth()
    }
    obg(e, t)
    {

        return EncircleUtils_1.EncircleUtils.PlanePosToHexPos(e, t)
    }
    CheckCanAddObstacle(e, t)
    {

        return this.zTg.CheckCanAddObstacle(this.obg(e, t))
    }
    Clear()
    {

        this.zTg.Clear();
        this.sFg = 0;
        this.oVg = 0
    }
    TryMoveMonster()
    {

        let e = !1;
        this.sFg = this.sFg % this.VTg.length;
        var t;
        i = this.VTg[this.sFg];
        return this.nbg(i) ? e = !0 : (t = !i.BeCaught; i.BeCaught = !0; this.nVg() || (t && EncirclePlayLevelController_1.EncirclePlayLevelController.GetInstance().SetMonsterDead(i.MapItemId); this.sFg += 1; e = this.TryMoveMonster()));
        this.sFg += 1, e
    }
    nVg()
    {

        for (const e of this.VTg)
            if (!e.BeCaught) return !1;
        return !0
    }
    TryShowMonsterMoveEffect()
    {

        if (!(this.VTg.length < 2))
        {

            for (const t of this.VTg) t.BeCaught && EncirclePlayLevelController_1.EncirclePlayLevelController.GetInstance().ShowItemMoveEffect(t.Pos, !1);
            let e = this.oVg % this.VTg.length;
            this.VTg[e].BeCaught && (this.oVg += 1; e = this.oVg % this.VTg.length), EncirclePlayLevelController_1.EncirclePlayLevelController.GetInstance().ShowItemMoveEffect(this.VTg[e].Pos, !0);
            this.oVg += 1
        }
    }
    nbg(e)
    {

        var t = this.zTg.GetOptimalEscapeRoutes(e);
        if (void 0 === t) return !1;
        if (EncirclePlayLevelController_1.EncirclePlayLevelController.GetInstance().GetGmLog())
        {

            var i = [];
            for (const r of t) i.push(EncircleUtils_1.EncircleUtils.HexPosToPlanePos(r));
            Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneGameplay", 99, "RoutePath", ["RoutePath", i])
        }
        return this.sbg(e, t), !0
    }
    sbg(e, t)
    {

        var i = e.Pos;
        e.BeTrapped ? (e.BeTrapped = !1, EncirclePlayLevelController_1.EncirclePlayLevelController.GetInstance().ChangeViewMapType(e.MapItemId, i, i)) : this.zTg.GetHex(t[1]).Type === EncircleHexType_1.EncircleHexType.LimitWall || this.zTg.GetHex(t[1]).Type === EncircleHexType_1.EncircleHexType.Monster ? EncirclePlayLevelController_1.EncirclePlayLevelController.GetInstance().ChangeViewMapType(e.MapItemId, i, i) : (EncirclePlayLevelController_1.EncirclePlayLevelController.GetInstance().ChangeViewMapType(e.MapItemId, t[1], i); e.Pos = t[1]; this.zTg.CheckInTrap(e, t[1]); this.zTg.ChangeMapType(t[1], EncircleHexType_1.EncircleHexType.Monster), i && this.zTg.ChangeMapType(i, EncircleHexType_1.EncircleHexType.Plain))
    }
    AddObstacle(e, t)
    {

        e = EncircleUtils_1.EncircleUtils.PlanePosToHexPos(e, t);
        this.zTg.AddObstacle(e), EncirclePlayLevelController_1.EncirclePlayLevelController.GetInstance().ChangeViewMapType(EncircleHexType_1.EncircleHexType.Wall, e, void 0)
    }
    CheckMonsterEscape()
    {

        let e = !1;
        for (const t of this.VTg) this.zTg.IsBoundary(t.Pos) && (e = !0);
        return e
    }
    CheckIsBoundary(e)
    {

        return this.zTg.IsBoundary(e)
    }
    PushWallLimit()
    {

        var e = [];
        for (const t of this.HTg.values()) EncirclePlayLevelController_1.EncirclePlayLevelController.GetInstance().GetCurrentRound() >= t.LimitRound && e.push(t);
        for (const i of e) EncirclePlayLevelController_1.EncirclePlayLevelController.GetInstance().ChangeViewMapType(EncircleHexType_1.EncircleHexType.Plain, i.Pos, void 0);
        this.zTg.ChangeMapType(i.Pos, EncircleHexType_1.EncircleHexType.Plain);
        this.HTg?.delete(EncircleUtils_1.EncircleUtils.HexPosToKey(i.Pos));
        for (const r of this.HTg.values()) EncirclePlayLevelController_1.EncirclePlayLevelController.GetInstance().ChangeViewMapType(LIMIT_WALL_ID, r.Pos, void 0)
    }
    GetAllMonsterId()
    {

        var e = [];
        for (const t of this.VTg) e.push(t.MapItemId);
        return e
    }
}
exports.EncirclePlayDataManager = EncirclePlayDataManager;
//# sourceMappingURL=EncirclePlayDataManager.js.map
