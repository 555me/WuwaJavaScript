"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.KscActionAttrUpdate = void 0;
const KscActionBase_1 = require("./KscActionBase");
class KscActionAttrUpdate extends KscActionBase_1.KscActionBase
{
    constructor(t, s)
    {
        super(t);
        this.Data = void 0;
        this.Data = s
    }
    async RunContent()
    {
        try
        {
            if (!this.IsCancel)
            {
                var t = this.KscCtrl.CurSubModel;
                s = t?.GetLogicProxy(this.EntityId) ?? 0;
                if (0 === s) this.Warn("Attr", "实体属性更新时找不到实体", ["creatureId";
this.EntityId]);
                else
                {
                    var e = t.KscEntities.get(s);
                    if (e && e.Valid)
                    {
                        var i = this.Data.tcC;
                        if (i)
                        {
                            var r = (e.KscEntity?.GetSkillComp())?.AttrSet_;
                            if (r)
                            {
                                e.ApplyAttrDelta(i.vGd);
                                var c = i.NIC ??
                                {};
                                o = r.LockedAttrValues_;
                                a = Object.keys(c).length;
                                n = o?.Num() ?? 0;
                                if (0 !== a || 0 !== n)
                                    if (0 === a) r.ClearAllLockedAttrValues();
                                    else
                                    {
                                        var f, h;
                                        A = new Set;
                                        for (const v of Object.keys(c)) A.add(Number(v));
                                        if (o && 0 < n)
                                            for (let t = 0; t < n; t++)
                                            {
                                                var l = o.GetKey(t);
                                                A.has(l) || r.UnlockAttrValue(l)
                                            }
                                        for ([f, h] of Object.entries(c))
                                        {
                                            var u = Number(f);
                                            r.LockAttrValue(u, h)
                                        }
                                    }
                            }
                            else this.Warn("Attr", "实体属性更新时 AttrSet 为空", ["kscEntityId", s])
                        }
                        else this.Warn("Attr", "实体属性更新时 AttributePbInfo 为空", ["kscEntityId", s])
                    }
                    else this.Warn("Attr", "实体属性更新时实体无效", ["kscEntityId", s])
                }
            }
        }
        finally
        {
            this.SetResult(), await this.Promise?.Promise
        }
    }
}
exports.KscActionAttrUpdate = KscActionAttrUpdate;
//# sourceMappingURL=KscActionAttrUpdate.js.map
