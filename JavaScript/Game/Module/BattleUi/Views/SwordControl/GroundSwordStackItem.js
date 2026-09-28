"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.GroundSwordStackItem = void 0;
const UE = require("ue");
Log_1 = require("../../../../../Core/Common/Log");
CustomPromise_1 = require("../../../../../Core/Common/CustomPromise");
LevelSequencePlayer_1 = require("../../../Common/LevelSequencePlayer");
GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract");
SEQUENCE_FULL = "Full";
SEQUENCE_PRE_USE = "PreUse";
SEQUENCE_USE = "Use";
SEQUENCE_UNLOCK = "Unlock";
class GroundSwordStackItem extends GridProxyAbstract_1.GridProxyAbstract
{
    constructor()
    {
        super(...arguments);
        this.$pt = void 0;
        this.ac = 2;
        this.Rny = 0
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIItem], [2, UE.UIItem]]
    }
    OnStart()
    {
        this.$pt = new LevelSequencePlayer_1.LevelSequencePlayer(this.GetRootItem())
    }
    OnBeforeDestroy()
    {
        this.Rny++;
        this.$pt?.Clear();
        this.$pt = void 0
    }
    Refresh(t, e, i)
    {
        var r;
        this.ac !== t && (r = this.ac; this.ac = t; this.$lm(r, t))
    }
    $lm(t, e)
    {
        var i = ++this.Rny;
        this.wny(t, e, i)
    }
    async wny(t, e, i)
    {
        if (2 !== e) return 2 === t ? await this.Lny(SEQUENCE_UNLOCK, i) && await this.Lny(SEQUENCE_FULL, i) ? void(0 === e && await this.Lny(SEQUENCE_PRE_USE, i)) : void 0 : void(1 === t && 0 === e ? await this.Lny(SEQUENCE_PRE_USE, i) : 0 === t && 1 === e && await this.Lny(SEQUENCE_USE, i) && await this.Lny(SEQUENCE_FULL, i));
        Log_1.Log.CheckWarn() && Log_1.Log.Warn("Battle", 18, "[3.6 地面御剑][GroundSwordStackItem]: 收到 UI 过渡到锁定态的请求，但当前无锁定动效链路，跳过处理", ["oldState", "" + t], ["newState", "" + e])
    }
    async Lny(t, e)
    {
        return !(e !== this.Rny || !this.$pt?.IsValid()) && (await this.$pt.PlaySequenceAsync(t, new CustomPromise_1.CustomPromise); e === this.Rny) && (this.$pt?.IsValid() ?? !1)
    }
}
exports.GroundSwordStackItem = GroundSwordStackItem;
//# sourceMappingURL=GroundSwordStackItem.js.map
