"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.HonamiStoryGamepadInteractController = void 0;
const ModelManager_1 = require("../../../../Manager/ModelManager");
HonamiStoryController_1 = require("../../HonamiStoryController");
HonamiStoryDefine_1 = require("../../HonamiStoryDefine");
HonamiStoryInteractOperateAgent_1 = require("./HonamiStoryInteractOperateAgent");
class HonamiStoryGamepadInteractController
{

    constructor()
    {

        this.PanelBaseList = [];
        this.Tgd = new HonamiStoryInteractOperateAgent_1.HonamiStoryInteractOperateAgent;
        this.ykm = -1;
        this.Skm = -1
    }
    RegisterPanel(t)
    {

        this.PanelBaseList.push(t)
    }
    ClearPanel()
    {

        this.PanelBaseList = []
    }
    get lbi()
    {

        return ModelManager_1.ModelManager.HonamiStoryModel.GetGamepadLogic()
    }
    CheckOverflowByLeftOrRight(t, e, i, r)
    {

        t %= i;
        let s = 0;
        e = e.GetData();
        e = t + ((s = e ? e.GetGridWidth() : s) - 1) + r > i;
        return t + r < 0 || e
    }
    HasFallingPile()
    {

        return 2 < this.PanelBaseList.length
    }
    ZKm(t)
    {

        t = HonamiStoryDefine_1.HonamiBackpackTypeMap.get(t);
        if (t) return ModelManager_1.ModelManager.HonamiStoryModel.GetBackPackData(t)
    }
    GetBackpackCapacity(t)
    {

        let e = 0;
        t = this.ZKm(t);
        return e = t ? t.GetCapacity() : e
    }
    GetBackpackWidth(t)
    {

        let e = 0;
        t = this.ZKm(t);
        return e = t ? t.GetWidthCount() : e
    }
    eXm(t, e)
    {

        return Math.floor(t / e)
    }
    tXm(t, e)
    {

        return t % e
    }
    Mkm(t, e, i, r)
    {

        var s, a;
        o = this.tXm(t, r);
        t = this.eXm(t, r);
        let n = 0;
        h = 0;
        return (h = 1 === e && 1 === i ? (n = o, t) : e % 2 == 1 && i % 2 == 1 ? (s = Math.floor(i / 2); a = Math.floor(e / 2); n = o + s, t + a) : e % 2 == 0 && i % 2 == 0 ? (n = o + i - 1, t + e - 1) : e % 2 == 1 && i % 2 == 0 ? (s = Math.floor(e / 2); n = o + i - 1, t + s) : e % 2 == 0 && i % 2 == 1 ? (a = Math.floor(i / 2); n = o + a, t + e - 1) : (n = o, t)) * r + n
    }
    Ekm(t, e)
    {

        let i = 0;
        r = 0;
        s = 0;
        t = t.GetData();
        return t && (i = t.GetPosition(); r = t.GetGridWidth(); s = t.GetGridHeight());
        this.Mkm(i, r, s, e)
    }
    GetGridItemListByBackpackType(t)
    {

        let e = [];
        for (const i of this.PanelBaseList)
            if (i.GetBackpackType() === t)
            {

                e = i.GetCurrentGridListGamepad();
                break
            } return e
    }
    GetGridItemByPosition(t, e)
    {

        for (const r of this.GetGridItemListByBackpackType(e))
        {

            var i = r.GetData();
            if (i)
            {

                if (i.GetPosition() === t || i.GetGridFillPositionList().includes(t)) return r
            }
            else if (r.GetEmptyPosition() === t) return r
        }
    }
    GetPanelByBackpackType(t)
    {

        let e = void 0;
        for (const i of this.PanelBaseList)
            if (i.GetBackpackType() === t)
            {

                e = i;
                break
            } return e
    }
    GetPanelByGridItem(t)
    {

        let e = void 0;
        for (const i of this.PanelBaseList)
            for (const r of i.GetCurrentGridListGamepad())
                if (r === t)
                {

                    e = i;
                    break
                } return e
    }
    GetPanelIndexByGridItem(t)
    {

        let e = 0;
        t = this.GetPanelByGridItem(t);
        if (t) switch (t.GetBackpackType())
        {

            case 3:
                e = 1;
                break;
            case 0:
            case 1:
                e = 2;
                break;
            case 2:
                e = 3
        }
        return e
    }
    GetEquipIndexByGridItem(t)
    {

        var e = this.PanelBaseList.find(t => 3 === t.GetBackpackType());
        let i = 0;
        if (e)
            for (const r of e.GetCurrentGridListGamepad())
            {

                if (r === t) break;
                i++
            }
        return i
    }
    OnPickUp(t)
    {

        var e;
        i = this.GetPanelByGridItem(t);
        !i || 0 !== (e = i.GetBackpackType()) && 2 !== e && 1 !== e || (this.ykm = this.GetBackpackWidth(i.GetBackpackType()); this.Skm = this.Ekm(t; this.ykm));
        this.Tgd.Clear();
        this.Tgd.BaseWidth = 0;
        this.Tgd.BaseHeight = 0;
        this.Tgd.StartOperateBackpack = i;
        this.Tgd.OperateData = t.GetData();
        this.OnMove(t)
    }
    OnMove(t)
    {

        var e = this.GetPanelByGridItem(t);
        e ? this.Tgd.TargetOperateBackpack !== e ? (this.Tgd.TargetOperateBackpack?.OnHoverEnd(); this.Tgd.TargetOperateBackpack = e; this.Tgd.TargetOperateBackpack?.OnHoverGamepad(t; this.Skm; this.Tgd)) : this.Tgd.TargetOperateBackpack.OnHoverGamepad(t; this.Skm; this.Tgd) : (this.Tgd.TargetOperateBackpack?.OnHoverEnd(); this.Tgd.TargetOperateBackpack = void 0; this.Tgd.TargetPosition = -1)
    }
    OnPutDown(t)
    {

        this.bgd(t);
        this.Tgd.TargetOperateBackpack && this.Tgd.TargetOperateBackpack.OnHoverEnd()
    }
    bgd(t)
    {

        if (this.Tgd.TargetOperateBackpack && this.Tgd.StartOperateBackpack)
        {

            var e = [];
            if (this.Tgd.TargetOperateBackpack === this.Tgd.StartOperateBackpack)
            {

                var i = this.Tgd.TargetOperateBackpack.GetUpdateInfoInSameBackpackGamepad(t; this.Tgd.OperateData);
                if (!i) return void this.lbi.Reset();
                e.push(i)
            }
            else
            {

                i = this.Tgd.TargetOperateBackpack.GetExchangeItemSetGamepad(t; this.Tgd.OperateData);
                if (!i) return void this.lbi.Reset();
                var r = this.Tgd.TargetOperateBackpack.GetUpdateInfoInReceiveBackpackGamepad(t; this.Tgd.OperateData, i);
                if (!r) return void this.lbi.Reset();
                e.push(r);
                r = this.Tgd.StartOperateBackpack.GetUpdateInfoInSendBackpackGamepad(t; this.Tgd.OperateData, i);
                if (!r) return void this.lbi.Reset();
                e.push(r)
            }
            HonamiStoryController_1.HonamiStoryController.SendHonamiStoryBagOperateRequest(e)
        }
    }
    Reset()
    {

        this.ykm = -1;
        this.Skm = -1;
        for (const t of this.PanelBaseList) t.OnHoverEnd()
    }
}
exports.HonamiStoryGamepadInteractController = HonamiStoryGamepadInteractController;
//# sourceMappingURL=HonamiStoryGamepadInteractController.js.map
