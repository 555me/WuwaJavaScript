"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.GameMainViewStorage = void 0;
class GameMainViewStorage
{

    static RegisterMainViewInfo(e, i)
    {

        this.fHu.set(e, i)
    }
    static RegisterMainViewInfoWorldInstance(e, i)
    {

        this.dpg.set(e, i)
    }
    static RegisterOtherMainViewInfo(e, i)
    {

        this.$Ep.set(e, i)
    }
    static GetMainViewInfo(e, i)
    {

        return 12 === e ? this.dpg.get(i) : this.fHu.get(e)
    }
    static GetMainViewName(e, i)
    {

        return 12 === e && this.dpg.has(i) ? "CommonGameMainView" : void 0 !== (i = this.$Ep.get(e)) ? i : this.fHu.has(e) ? "CommonGameMainView" : "BattleView"
    }
}(exports.GameMainViewStorage = GameMainViewStorage).fHu = new Map;
GameMainViewStorage.dpg = new Map, GameMainViewStorage.$Ep = new Map;
//# sourceMappingURL=GameMainViewStorage.js.map
