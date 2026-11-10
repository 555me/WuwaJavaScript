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
        this.X0y = [];
        e = e.GetContent().GetComponentByClass(UE.UILayoutBase.StaticClass());
        this.MKi = new GenericLayout_1.GenericLayout(e, () => new RoverlikeLevelInfoItem_1.RoverlikeLevelInfoItem)
    }
    RefreshByConfig(e)
    {
        e = this.lFv(e);
        const t = this.J0y(this.X0y, e);
        this.X0y = e;
        this.MKi.RefreshByData(e, () =>
        {
            this.Z0y(t)
        })
    }
    lFv(e)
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
    J0y(t, r)
    {
        var i = [];
        if (0 !== t.length)
            for (let e = 0; e < r.length; e++)
            {
                var o = r[e];
                s = t[e];
                s && s.TextId === o.TextId && this.epy(s.Params, o.Params) || i.push(e)
            }
        return i
    }
    epy(t, r)
    {
        if (t.length !== r.length) return !1;
        for (let e = 0; e < t.length; e++)
            if (t[e] !== r[e]) return !1;
        return !0
    }
    Z0y(e)
    {
        for (const t of e) this.MKi.GetLayoutItemByIndex(t)?.PlayRefreshAnim()
    }
}
exports.RoverlikeLevelInfoList = RoverlikeLevelInfoList;
//# sourceMappingURL=RoverlikeLevelInfoList.js.map
