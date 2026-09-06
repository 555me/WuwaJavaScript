"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DangoBrawlBattleBuffListItem = void 0;
const UE = require("ue");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase");
DangoBrawlInterface_1 = require("../../../Activity/ActivityContent/DangoBrawl/DangoBrawlInterface");
GenericLayout_1 = require("../../../Util/Layout/GenericLayout");
DangoBrawlBattleBuffItem_1 = require("./DangoBrawlBattleBuffItem");
class DangoBrawlBattleBuffListItem extends UiPanelBase_1.UiPanelBase
{
    constructor(t)
    {
        super();
        this.JsM = void 0;
        this.OnOpenDetailView = void 0;
        this.OVc = void 0;
        this.ZsM = [];
        this.eaM = [];
        this.taM = [];
        this.gDo = () =>
        {
            var t = new DangoBrawlBattleBuffItem_1.DangoBrawlBattleBuffItem;
            return t.OnClickBuff = this.iaM, t
        };
        this.BT1 = () =>
        {
            this.OnOpenDetailView?.(this.JsM, 0)
        };
        this.iaM = t =>
        {
            this.OnOpenDetailView?.(this.JsM, t)
        };
        this.JsM = t
    }
    raM()
    {
        var e = [];
        for (const t of ConfigManager_1.ConfigManager.DangoBrawlConfig.GetBuffConfigList()) t.BuffType === this.JsM && e.push(Object.assign(new DangoBrawlInterface_1.DangoBrawlBattleBuffItemData,
        {
            ConfigId: t.Id,
            SortIndex: t.SortIndex,
            FloorValue: 0,
            IsActivate: !1
        }));
        e.sort((t, e) => t.SortIndex - e.SortIndex);
        var a = [];
        i = Math.min(e.length, DangoBrawlBattleBuffListItem.oaM);
        for (let t = 0; t < i; t++)
        {
            var s = e[t];
            this.taM.push(s.ConfigId), a.push(s)
        }
        return a
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIButtonComponent], [1, UE.UIHorizontalLayout], [2, UE.UIItem]];
        this.BtnBindInfo = [[0;
this.BT1]]
    }
    OnStart()
    {
        this.ZsM = this.raM();
        this.OVc = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(1); this.gDo);
        this.OVc.RefreshByData(this.ZsM)
    }
    naM(t)
    {
        return this.taM.includes(t)
    }
    RestoreFromSnapshot(t)
    {
        this.eaM.length = 0;
        for (const i of this.ZsM) i.IsActivate = !1;
        i.FloorValue = 0;
        i.Operation = void 0;
        for (const s of t)
        {
            var e;
            a = ConfigManager_1.ConfigManager.DangoBrawlConfig.GetBuffConfigById(s.BuffConfigId);
            void 0 !== a && a.BuffType === this.JsM && (void 0 !== (e = this.eaM.find(t => t.ConfigId === s.BuffConfigId)) ? e.FloorValue = s.Stack : this.eaM.push(Object.assign(new DangoBrawlInterface_1.DangoBrawlBattleBuffItemData,
            {
                ConfigId: s.BuffConfigId,
                SortIndex: a.SortIndex,
                FloorValue: s.Stack,
                IsActivate: !0
            })), void 0 !== (e = this.ZsM.find(t => t.ConfigId === s.BuffConfigId))) && (e.IsActivate = !0; e.FloorValue = s.Stack)
        }
        this.OVc?.RefreshByData(this.ZsM)
    }
    saM(t)
    {
        const e = t.BuffConfigId;
        var a = ConfigManager_1.ConfigManager.DangoBrawlConfig.GetBuffConfigById(e);
        i = this.eaM.find(t => t.ConfigId === e);
        switch (t.Op)
        {
            case 0:
                break;
            case 1:
            case 2:
                void 0 !== i ? (i.FloorValue = t.NewStack; i.IsActivate = !0) : this.eaM.push(Object.assign(new DangoBrawlInterface_1.DangoBrawlBattleBuffItemData,
                {
                    ConfigId: e,
                    SortIndex: a?.SortIndex ?? 0,
                    FloorValue: t.NewStack,
                    IsActivate: !0
                }));
                break;
            case 3:
                void 0 !== i && this.eaM.splice(this.eaM.indexOf(i), 1)
        }
    }
    aaM(t, e)
    {
        switch (t.Operation = e.Op, e.Op)
        {
            case 0:
                break;
            case 1:
            case 2:
                t.IsActivate = !0;
                t.FloorValue = e.NewStack;
                break;
            case 3:
                t.IsActivate = !1;
                t.FloorValue = 0
        }
        this.OVc?.RefreshGridProxyByKey(t.ConfigId)
    }
    Refresh(t)
    {
        this.saM(t);
        const e = t.BuffConfigId;
        var a;
        this.naM(e) && void 0 !== (a = this.ZsM.find(t => e === t.ConfigId)) && this.aaM(a, t)
    }
    BuildBuffDetailDataList(t = 0)
    {
        var e = [];
        for (const a of this.eaM) e.push(Object.assign(new DangoBrawlInterface_1.DangoBrawlBattleBuffDetailItemData,
        {
            BaseData: a,
            IsSelected: t === a.ConfigId
        }));
        return e
    }
}(exports.DangoBrawlBattleBuffListItem = DangoBrawlBattleBuffListItem).oaM = 5;
//# sourceMappingURL=DangoBrawlBattleBuffListItem.js.map
