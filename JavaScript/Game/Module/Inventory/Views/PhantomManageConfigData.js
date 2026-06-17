"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.PhantomManageConfigData = void 0;
const Protocol_1 = require("../../../../Core/Define/Net/Protocol");
ConfigManager_1 = require("../../../Manager/ConfigManager");
ModelManager_1 = require("../../../Manager/ModelManager");
InventoryDefine_1 = require("../InventoryDefine");
class PhantomManageConfigData
{

    constructor(t)
    {

        this.E9 = Protocol_1.Aki.Protocol.Oxu.Proto_AutoLock;
        this.Xy = -1;
        this.Xqu = !1;
        this.he = ConfigManager_1.ConfigManager.TextConfig.GetMultiText(InventoryDefine_1.EMPTY_CONFIG_TEXT_ID);
        this.Yqu = new Map;
        this.qdd = -1;
        this.Xy = t;
        t = ModelManager_1.ModelManager.InventoryModel.GetFilterIdConst();
        for (const e of ConfigManager_1.ConfigManager.FilterConfig.GetFilterConfig(t).RuleList) this.Yqu.set(e, [])
    }
    SetDisplayIndex(t)
    {

        this.qdd = t
    }
    GetDisplayIndex()
    {

        return this.qdd
    }
    GetIndex()
    {

        return this.Xy
    }
    GetIndexString()
    {

        var t = this.Xy + 1;
        return t < 10 ? "0" + t : t.toString()
    }
    GetIsOn()
    {

        return this.Xqu
    }
    SetIsOn(t)
    {

        this.Xqu = t
    }
    GetName()
    {

        return this.he
    }
    SetName(t)
    {

        this.he = t
    }
    GetType()
    {

        return this.E9
    }
    GetValueListByRuleId(t)
    {

        return this.Yqu.get(t) ?? []
    }
    GetRuleIdMapValueList()
    {

        return new Map(this.Yqu)
    }
    SetRuleIdMapValueList(t)
    {

        this.Yqu.clear();
        var e = ModelManager_1.ModelManager.InventoryModel.GetFilterIdConst();
        for (const r of ConfigManager_1.ConfigManager.FilterConfig.GetFilterConfig(e).RuleList) this.Yqu.set(r, t.get(r) ?? [])
    }
    SetType(t)
    {

        this.E9 = t
    }
    IsEmpty()
    {

        if (0 !== this.Yqu.size)
            for (const t of this.Yqu.values())
                if (0 !== t.length) return !1;
        return !0
    }
    IsEqual(t, e)
    {

        if (!e || t !== this.Xqu) return !1;
        for (const [i, n] of this.Yqu)
        {

            var r = e.get(i);
            if (!r || r.length !== n.length || !r.every((t, e) => t === n[e])) return !1
        }
        return !0
    }
    Parse(t)
    {

        this.Reset(!0, !0);
        this.Xqu = t.qjn;
        this.he = t.H8n;
        this.Xy = t.c5n;
        for (const e of t.Dxu) this.Yqu.set(e.Bxu, e.kxu)
    }
    Integrate()
    {

        var t, e;
        r = [];
        for ([t, e] of this.Yqu) r.push(
        {

            Bxu: t,
            kxu: e
        });
        return {

            c5n: this.Xy,
            qjn: this.Xqu,
            H8n: this.he,
            Dxu: r
        }
    }
    Reset(t, e)
    {

        this.Xy = t ? -1 : this.Xy;
        this.Xqu = !1;
        this.he = e ? ConfigManager_1.ConfigManager.TextConfig.GetMultiText(InventoryDefine_1.EMPTY_CONFIG_TEXT_ID) : this.he;
        this.Yqu.clear();
        t = ModelManager_1.ModelManager.InventoryModel.GetFilterIdConst();
        for (const r of ConfigManager_1.ConfigManager.FilterConfig.GetFilterConfig(t).RuleList) this.Yqu.set(r, [])
    }
    Clone()
    {

        var t = new PhantomManageConfigData(this.Xy);
        return t.Xqu = this.Xqu;
        t.he = this.he;
        t.E9 = this.E9;
        t.Yqu = new Map(this.Yqu), t
    }
}
exports.PhantomManageConfigData = PhantomManageConfigData;
//# sourceMappingURL=PhantomManageConfigData.js.map
