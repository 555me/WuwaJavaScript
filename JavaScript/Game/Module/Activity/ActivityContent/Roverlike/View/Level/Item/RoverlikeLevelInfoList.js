"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RoverlikeLevelInfoList = void 0;
const UE = require("ue");
GenericLayout_1 = require("../../../../../../Util/Layout/GenericLayout");
RoverlikeLevelInfoItem_1 = require("./RoverlikeLevelInfoItem");
class RoverlikeLevelInfoList
{
    constructor(e)
    {
        this.aXv = [];
        e = e.GetContent().GetComponentByClass(UE.UILayoutBase.StaticClass());
        this.MKi = new GenericLayout_1.GenericLayout(e, () => new RoverlikeLevelInfoItem_1.RoverlikeLevelInfoItem)
    }
    RefreshByConfig(e)
    {
        e = this.eAv(e);
        const t = this._Xv(this.aXv, e);
        this.aXv = e;
        this.MKi.RefreshByData(e, () =>
        {
            this.uXv(t)
        })
    }
    eAv(e)
    {
        var t = [];
        if (e)
        {
            t.push(
            {
                TextId: e.LevelRoomNumDesc,
                Params: e.LevelRoomNumParam
            }), t.push(
            {
                TextId: e.LevelMonsterRateDesc,
                Params: e.LevelMonsterRateParam
            }), t.push(
            {
                TextId: e.LevelRewardRateDesc,
                Params: e.LevelRewardRateParam
            });
            var r = e.LevelDetailDesc;
            i = e.LevelDetailParam;
            for (let e = 0; e < r.length; e++) t.push(
            {
                TextId: r[e],
                Params: i[e]?.ArrayInt ?? []
            })
        }
        return t
    }
    _Xv(t, r)
    {
        var i = [];
        if (0 !== t.length)
            for (let e = 0; e < r.length; e++)
            {
                var o = r[e];
                s = t[e];
                s && s.TextId === o.TextId && this.cXv(s.Params, o.Params) || i.push(e)
            }
        return i
    }
    cXv(t, r)
    {
        if (t.length !== r.length) return !1;
        for (let e = 0; e < t.length; e++)
            if (t[e] !== r[e]) return !1;
        return !0
    }
    uXv(e)
    {
        for (const t of e) this.MKi.GetLayoutItemByIndex(t)?.PlayRefreshAnim()
    }
}
exports.RoverlikeLevelInfoList = RoverlikeLevelInfoList;
//# sourceMappingURL=RoverlikeLevelInfoList.js.map
