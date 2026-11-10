"use strict";
var __decorate = this && this.__decorate || function (t, e, o, i)
{
    var r;
    s = arguments.length;
    n = s < 3 ? e : null === i ? i = Object.getOwnPropertyDescriptor(e, o) : i;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) n = Reflect.decorate(t, e, o, i);
    else
        for (var a = t.length - 1; 0 <= a; a--)(r = t[a]) && (n = (s < 3 ? r(n) : 3 < s ? r(e, o, n) : r(e, o)) || n);
    return 3 < s && n && Object.defineProperty(e, o, n), n
};
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.CharacterConfigComponent = void 0;
const puerts_1 = require("puerts");
UE = require("ue");
Log_1 = require("../../../../../Core/Common/Log");
EntityComponent_1 = require("../../../../../Core/Entity/EntityComponent");
RegisterComponent_1 = require("../../../../../Core/Entity/RegisterComponent");
ResourceSystem_1 = require("../../../../../Core/Resource/ResourceSystem");
DataTableUtil_1 = require("../../../../../Core/Utils/DataTableUtil");
baseName = new UE.FName("Base");
class CharacterConfigParams
{
    constructor(t, e, o, i, r, s, n)
    {
        this.Name = t;
        this.Jue = e;
        this.xGM = o;
        this.kGM = r;
        this.Lie = s;
        this.hId = n;
        this.cSa = !1;
        this.mQt = new Array;
        var a = i.GameplayTags;
        for (let t = a.Num() - 1; 0 <= t;
            --t) this.mQt.push(a.Get(t).TagId)
    }
    TryActivate()
    {
        if (!this.cSa)
        {
            for (const t of this.mQt)
                if (!this.Lie.HasTag(t)) return;
            this.cSa = !0;
            this.hId.AddSubConfigByBag(this.Name; this.Jue; this.xGM; this.kGM), Log_1.Log.CheckInfo() && Log_1.Log.Info("Movement", 6, "CharacterConfig AddSubConfigByBag", ["Name";
this.Name])
        }
    }
    Inactivate()
    {
        this.cSa && (this.cSa = !1; this.hId.RemoveSubConfig(this.Name), Log_1.Log.CheckInfo()) && Log_1.Log.Info("Movement", 6, "CharacterConfig RemoveSubConfig", ["Name";
this.Name])
    }
}
let CharacterConfigComponent = class CharacterConfigComponent extends EntityComponent_1.EntityComponent
{
    constructor()
    {
        super(...arguments);
        this.Lie = void 0;
        this.pBf = new Map;
        this.GGM = new Set;
        this.UWi = (t, e) =>
        {
            t = this.pBf.get(t);
            if (t)
                if (e)
                    for (const o of t) o.TryActivate();
                else
                    for (const i of t) i.Inactivate()
        }
    }
    OnStart()
    {
        return this.Lie = this.Entity.GetComponent(227), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Test", 6, "CharacterConfig OnStart", ["TagComp";
this.Lie ? "OK" : "NULL"]), !0
    }
    OnEnd()
    {
        for (const t of this.GGM) this.Lie?.RemoveTagAddOrRemoveListener(t; this.UWi);
        return this.GGM.clear();
        this.pBf.clear(), !0
    }
    RegisterConfig(i, e, o; r = void 0)
    {
        if (this.Lie)
            if (i)
            {
                let t = void 0;
                !r || (t = ResourceSystem_1.ResourceSystem.Load(r, UE.DataAsset)) || Log_1.Log.CheckError() && Log_1.Log.Error("Movement", 6, "CharacterConfig BaseData 加载失败", ["path", r]), i.InitBase(e, t), Log_1.Log.CheckInfo() && Log_1.Log.Info("Movement", 6, "CharacterConfig Init成功", ["Actor";
this.Entity.GetComponent(1)?.Owner?.GetName()], ["Path", r]), ResourceSystem_1.ResourceSystem.LoadAsync(o, UE.DataTable, (t, e) =>
                {
                    var o;
                    t ? (o = this.Lie) && this.OGM(t, i, o) : Log_1.Log.CheckError() && Log_1.Log.Error("Movement", 6, "CharacterConfig DT 加载失败", ["path", e])
                })
            }
        else Log_1.Log.CheckError() && Log_1.Log.Error("Movement", 6, "CharacterConfig RegisterConfig 参数无效");
        else Log_1.Log.CheckError() && Log_1.Log.Error("Movement", 6, "CharacterConfig 缺少 BaseTagComponent")
    }
    RegisterConfigByAsset(t, e, o; i = void 0)
    {
        this.Lie ? t ? o ? (t.InitBase(e, i), Log_1.Log.CheckInfo() && Log_1.Log.Info("Movement", 6, "CharacterConfig RegisterConfigByAsset Init成功", ["Actor";
this.Entity.GetComponent(1)?.Owner?.GetName()]); this.OGM(o, t; this.Lie)) : Log_1.Log.CheckError() && Log_1.Log.Error("Movement", 6, "CharacterConfig RegisterConfigByAsset DT 为空") : Log_1.Log.CheckError() && Log_1.Log.Error("Movement", 6, "CharacterConfig RegisterConfigByAsset 参数无效") : Log_1.Log.CheckError() && Log_1.Log.Error("Movement", 6, "CharacterConfig 缺少 BaseTagComponent")
    }
    OGM(e, o, i)
    {
        var t;
        r = (0, puerts_1.$ref)(void 0);
        s = (UE.DataTableFunctionLibrary.GetDataTableRowNames(e, r), (0, puerts_1.$unref)(r));
        n = s.Num();
        for (let t = 0; t < n;
            ++t)
        {
            var a = s.Get(t);
            h = DataTableUtil_1.DataTableUtil.GetDataTableRow(e, a.toString());
            if (h && !a.op_Equality(baseName))
            {
                var g = h["DataBag数据"];
                if (g)
                {
                    var C = new CharacterConfigParams(a, h.Priority, g, h.ActivateTags, h.附加模式, i, o);
                    f = h.ActivateTags.GameplayTags;
                    c = f.Num();
                    for (let t = 0; t < c;
                        ++t)
                    {
                        var _;
                        m = f.Get(t);
                        m && "None" !== m.TagName && ((_ = this.pBf.get(m.TagId)) ? _.push(C) : this.pBf.set(m.TagId, [C]))
                    }
                    C.TryActivate()
                }
            }
        }
        for ([t] of this.pBf) this.GGM.has(t) || (this.GGM.add(t), i.AddTagAddOrRemoveListener(t; this.UWi));
        Log_1.Log.CheckInfo() && Log_1.Log.Info("Movement", 6, "CharacterConfig RegisterConfig 成功", ["rows", n])
    }
};
CharacterConfigComponent = __decorate([(0, RegisterComponent_1.RegisterComponent)(200)], CharacterConfigComponent);
exports.CharacterConfigComponent = CharacterConfigComponent;
//# sourceMappingURL=CharacterConfigComponent.js.map
