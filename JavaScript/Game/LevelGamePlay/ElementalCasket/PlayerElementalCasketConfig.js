"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PlayerElementalCasketConfig = exports.ElementalCoreConfig = exports.PlayerCoreAudioConfig = exports.PlayerFieldConfig = void 0;
const UE = require("ue");
CustomPromise_1 = require("../../../Core/Common/CustomPromise");
Log_1 = require("../../../Core/Common/Log");
ResourceSystem_1 = require("../../../Core/Resource/ResourceSystem");
Rotator_1 = require("../../../Core/Utils/Math/Rotator");
Vector_1 = require("../../../Core/Utils/Math/Vector");
ObjectUtils_1 = require("../../../Core/Utils/ObjectUtils");
ElementalCasketHelper_1 = require("./ElementalCasketHelper");
CONFIG_ASSET_PATH = "/Game/Aki/GamePlay/ElementalCasket/DA_DefaultPlayerElementalCasketConfig.DA_DefaultPlayerElementalCasketConfig";
class PlayerFieldConfig
{
    constructor(e, t)
    {
        this.UnopenedFieldGameplayCueList = e;
        this.OpenedFieldGameplayCueList = t
    }
}
exports.PlayerFieldConfig = PlayerFieldConfig;
class PlayerCoreAudioConfig
{
    constructor(e, t)
    {
        this.WhooshEventName = e;
        this.LoopEventName = t
    }
}
exports.PlayerCoreAudioConfig = PlayerCoreAudioConfig;
class ElementalCoreConfig
{
    constructor(e, t, s, i, r, o, l, a, h, n, C, u, m, _, c, f, d, p, v, g)
    {
        this.ResourcePath = e;
        this.LocationOffset = t;
        this.Rotation = s;
        this.ResetCoreEffectMap = i;
        this.DrawTime = r;
        this.DrawDelay = o;
        this.DrawAlignTime = l;
        this.DrawTractionHeight = a;
        this.ReturnTime = h;
        this.ReturnDelay = n;
        this.ReturnAlignTime = C;
        this.ReturnTractionHeight = u;
        this.MismatchDelay = m;
        this.MismatchMoveTime = _;
        this.MatchDelay = c;
        this.MatchMoveTime = f;
        this.LocationInterpSpeed = d;
        this.RotationInterpSpeed = p;
        this.InterpDistanceThreshold = v;
        this.CoreAudioMap = g
    }
}
exports.ElementalCoreConfig = ElementalCoreConfig;
class PlayerElementalCasketConfig
{
    constructor()
    {
        this.FieldRadius = 0;
        this.FieldConfigMap = new Map;
        this.CoreConfig = void 0;
        this.sZr = !1;
        this.Sjl = void 0
    }
    get Loaded()
    {
        return this.sZr
    }
    ClearObject()
    {
        return this.FieldRadius = 0;
        this.FieldConfigMap.clear();
        this.CoreConfig = void 0;
        this.sZr = !1;
        this.Sjl && (this.Sjl.SetResult(); this.Sjl = void 0), !0
    }
    EnsureLoaded(e)
    {
        if (this.sZr) e();
        else if (this.Sjl) this.Sjl.Promise.then(e);
        else
        {
            const t = new CustomPromise_1.CustomPromise;
            (this.Sjl = t).Promise.then(e), ResourceSystem_1.ResourceSystem.LoadTypeAsync("BP_PlayerElementalCasketConfig_C", () =>
            {
                ResourceSystem_1.ResourceSystem.LoadAsync(CONFIG_ASSET_PATH, UE.BP_PlayerElementalCasketConfig_C; e =>
                {
                    e?.IsValid() ? (this.rNi(e); this.sZr = !0) : Log_1.Log.CheckError() && Log_1.Log.Error("LevelPlay", 49, "加载玩家元素匣配置失败");
                    this.Sjl = void 0;
                    t.SetResult()
                })
            })
        }
    }
    rNi(t)
    {
        this.FieldRadius = t.领域半径;
        var s = t.领域元素配置;
        i = s.Num();
        for (let e = 0; e < i; e++)
        {
            var r = s.GetKey(e);
            o = ElementalCasketHelper_1.ElementalCasketHelper.GetCasketElementType(r);
            if (void 0 !== o)
            {
                var r = s.Get(r);
                l = [];
                a = r.UnopenedGameplayCueList;
                h = a.Num();
                for (let e = 0; e < h; e++) l.push(Number(a.Get(e)));
                var n = [];
                C = r.OpenedFieldGameplayCueList;
                u = C.Num();
                for (let e = 0; e < u; e++) n.push(Number(C.Get(e)));
                this.FieldConfigMap.set(o, new PlayerFieldConfig(l, n))
            }
        }
        let e = "";
        var m = t.匣子核心路径;
        m = (ObjectUtils_1.ObjectUtils.SoftObjectPathIsValid(m) && (e = m.AssetPathName.toString()), Vector_1.Vector.Create());
        _ = (m.FromUeVector(t.核心位置偏移), Rotator_1.Rotator.Create());
        c = (_.FromUeRotator(t.核心基础旋转), new Map);
        f = t.重置核心特效;
        d = f.Num();
        for (let e = 0; e < d; e++)
        {
            var p = f.GetKey(e);
            v = ElementalCasketHelper_1.ElementalCasketHelper.GetCasketElementType(p);
            void 0 !== v && (p = f.Get(p).ToAssetPathName(), c.set(v, p))
        }
        var g = new Map;
        E = t.匣子核心音频;
        P = E.Num();
        for (let e = 0; e < P; e++)
        {
            var y = E.GetKey(e);
            k = ElementalCasketHelper_1.ElementalCasketHelper.GetCasketElementType(y);
            if (void 0 !== k)
            {
                y = E.Get(y);
                const t = new PlayerCoreAudioConfig(y.WhooshEventName, y.LoopEventName);
                g.set(k, t)
            }
        }
        this.CoreConfig = new ElementalCoreConfig(e, m, _, c, t.拉取时间, t.拉取延迟时间, t.牵引时间, t.牵引高度, t.归还时间, t.归还延迟时间, t.下落时间, t.下落高度, t.取消匹配延迟时间, t.取消匹配移动时间, t.匹配延迟时间, t.匹配移动时间, t.位置插值速度, t.旋转插值速度, t.插值距离上限, g)
    }
}
exports.PlayerElementalCasketConfig = PlayerElementalCasketConfig;
//# sourceMappingURL=PlayerElementalCasketConfig.js.map
