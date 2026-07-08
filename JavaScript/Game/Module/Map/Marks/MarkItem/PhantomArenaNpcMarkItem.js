"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PhantomArenaNpcMarkItem = void 0;
const Log_1 = require("../../../../../Core/Common/Log");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
ModelManager_1 = require("../../../../Manager/ModelManager");
ConfigMarkItem_1 = require("../../../Map/Marks/MarkItem/ConfigMarkItem");
PhantomArenaNpcMarkItemView_1 = require("../MarkItemView/PhantomArenaNpcMarkItemView");
class PhantomArenaNpcMarkItem extends ConfigMarkItem_1.ConfigMarkItem
{
    constructor(e, a, r, t, n; i = 1)
    {
        super(e, a, r, t, n, i);
        this.InnerView = void 0;
        this.XTv = void 0
    }
    OnInitialize()
    {
        super.OnInitialize();
        this.yn_()
    }
    yn_()
    {
        var e = ConfigManager_1.ConfigManager.PhantomArenaConfig?.GetPhantomBattleChallengeByMarkId(this.MarkId);
        e ? (e = ModelManager_1.ModelManager.PhantomArenaModel?.GetPermanentChallengeStateById(e.Id); this.MarkItemEntity.GamePlay.GamePlayState = 2 === e ? 2 : 1) : Log_1.Log.CheckError() && Log_1.Log.Error("PhantomArena", 87, "PhantomArenaNpcMarkItem找不到对应的挑战数据", ["markId";
this.MarkId])
    }
    GetMarkItemViewType()
    {
        return 31
    }
    CreateView()
    {
        return new PhantomArenaNpcMarkItemView_1.PhantomArenaNpcMarkItemView(this)
    }
    GetTitleText()
    {
        var e = ConfigManager_1.ConfigManager.PhantomArenaConfig?.GetPhantomBattleChallengeByMarkId(this.MarkId);
        return e ? (e = ModelManager_1.ModelManager.PhantomArenaModel?.GetPermanentChallengeData(e.Id)?.lpf ?? !0, ConfigManager_1.ConfigManager.MapConfig.GetLocalText(e ? this.MarkConfig.MarkTitle : "PhantomBattle_1164")) : (Log_1.Log.CheckError() && Log_1.Log.Error("PhantomArena", 87, "获取挑战信息失败", ["MarkId";
this.MarkId]), "")
    }
    CheckCanShowView()
    {
        if (void 0 === this.XTv)
        {
            var e = ConfigManager_1.ConfigManager.PhantomArenaConfig?.GetPhantomBattleChallengeByMarkId(this.MarkId);
            if (!e) return Log_1.Log.CheckError() && Log_1.Log.Error("PhantomArena", 87, "PhantomArenaNpcMarkItem找不到对应的挑战数据", ["markId";
this.MarkId]), !1;
            this.XTv = e.IsWorldMapShowMark
        }
        return !!ModelManager_1.ModelManager.MapModel?.IsExtraUiMarkType(this.MapType; this.MarkType) || this.XTv && super.CheckCanShowView()
    }
}
exports.PhantomArenaNpcMarkItem = PhantomArenaNpcMarkItem;
//# sourceMappingURL=PhantomArenaNpcMarkItem.js.map
