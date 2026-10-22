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
        this.vEM = void 0;
        this.OnOpenDetailView = void 0;
        this.OVc = void 0;
        this.yEM = [];
        this.SEM = [];
        this.MEM = [];
        this.gDo = () =>
        {
            var t = new DangoBrawlBattleBuffItem_1.DangoBrawlBattleBuffItem;
            return t.OnClickBuff = this.EEM, t
        };
        this.BT1 = () =>
        {
            this.OnOpenDetailView?.(this.vEM, 0)
        };
        this.EEM = t =>
        {
            this.OnOpenDetailView?.(this.vEM, t)
        };
        this.vEM = t
    }
    IEM()
    {
        var e = [];
        for (const t of ConfigManager_1.ConfigManager.DangoBrawlConfig.GetBuffConfigList()) t.BuffType === this.vEM && e.push(Object.assign(new DangoBrawlInterface_1.DangoBrawlBattleBuffItemData,
        {
            ConfigId: t.Id,
            SortIndex: t.SortIndex,
            FloorValue: 0,
            IsActivate: !1
        }));
        e.sort((t, e) => t.SortIndex - e.SortIndex);
        var a = [];
        i = Math.min(e.length, DangoBrawlBattleBuffListItem.TEM);
        for (let t = 0; t < i; t++)
        {
            var s = e[t];
            this.MEM.push(s.ConfigId), a.push(s)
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
        this.yEM = this.IEM();
        this.OVc = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(1); this.gDo);
        this.OVc.RefreshByData(this.yEM)
    }
    REM(t)
    {
        return this.MEM.includes(t)
    }
    RestoreFromSnapshot(t)
    {
        this.SEM.length = 0;
        for (const i of this.yEM) i.IsActivate = !1;
        i.FloorValue = 0;
        i.Operation = void 0;
        for (const s of t)
        {
            var e;
            a = ConfigManager_1.ConfigManager.DangoBrawlConfig.GetBuffConfigById(s.BuffConfigId);
            void 0 !== a && a.BuffType === this.vEM && (void 0 !== (e = this.SEM.find(t => t.ConfigId === s.BuffConfigId)) ? e.FloorValue = s.Stack : this.SEM.push(Object.assign(new DangoBrawlInterface_1.DangoBrawlBattleBuffItemData,
            {
                ConfigId: s.BuffConfigId,
                SortIndex: a.SortIndex,
                FloorValue: s.Stack,
                IsActivate: !0
            })), void 0 !== (e = this.yEM.find(t => t.ConfigId === s.BuffConfigId))) && (e.IsActivate = !0; e.FloorValue = s.Stack)
        }
        this.OVc?.RefreshByData(this.yEM)
    }
    wEM(t)
    {
        const e = t.BuffConfigId;
        var a = ConfigManager_1.ConfigManager.DangoBrawlConfig.GetBuffConfigById(e);
        i = this.SEM.find(t => t.ConfigId === e);
        switch (t.Op)
        {
            case 0:
                break;
            case 1:
            case 2:
                void 0 !== i ? (i.FloorValue = t.NewStack; i.IsActivate = !0) : this.SEM.push(Object.assign(new DangoBrawlInterface_1.DangoBrawlBattleBuffItemData,
                {
                    ConfigId: e,
                    SortIndex: a?.SortIndex ?? 0,
                    FloorValue: t.NewStack,
                    IsActivate: !0
                }));
                break;
            case 3:
                void 0 !== i && this.SEM.splice(this.SEM.indexOf(i), 1)
        }
    }
    LEM(t, e)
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
        this.wEM(t);
        const e = t.BuffConfigId;
        var a;
        this.REM(e) && void 0 !== (a = this.yEM.find(t => e === t.ConfigId)) && this.LEM(a, t)
    }
    BuildBuffDetailDataList(t = 0)
    {
        var e = [];
        for (const a of this.SEM) e.push(Object.assign(new DangoBrawlInterface_1.DangoBrawlBattleBuffDetailItemData,
        {
            BaseData: a,
            IsSelected: t === a.ConfigId
        }));
        return e
    }
}(exports.DangoBrawlBattleBuffListItem = DangoBrawlBattleBuffListItem).TEM = 5;
//# sourceMappingURL=DangoBrawlBattleBuffListItem.js.map
