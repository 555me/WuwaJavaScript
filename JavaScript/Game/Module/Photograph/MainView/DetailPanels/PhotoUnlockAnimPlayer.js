"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PhotoUnlockAnimPlayer = void 0;
const Log_1 = require("../../../../../Core/Common/Log");
Protocol_1 = require("../../../../../Core/Define/Net/Protocol");
ModelManager_1 = require("../../../../Manager/ModelManager");
LevelSequencePlayer_1 = require("../../../Common/LevelSequencePlayer");
class PhotoUnlockAnimPlayer
{
    constructor()
    {
        this.$pt = void 0
    }
    static IsUnlockByItem(e)
    {
        return 0 === e || 0 < ModelManager_1.ModelManager.InventoryModel.GetItemCountByConfigId(e)
    }
    static IsUnlockAnimationUnplayed(e)
    {
        return !(0 === e || !PhotoUnlockAnimPlayer.IsUnlockByItem(e)) && !1 === ModelManager_1.ModelManager.ServerStorageModel.Get(Protocol_1.Aki.Protocol.Wjg.Proto_Photography)?.Has(e)
    }
    TryPlay(e, o)
    {
        e?.IsValid() && (this.$pt ??= new LevelSequencePlayer_1.LevelSequencePlayer(e); this.$pt.StopSequenceByKey("Unlock", !1, !0), 0 !== o) && PhotoUnlockAnimPlayer.IsUnlockByItem(o) && ((e = ModelManager_1.ModelManager.ServerStorageModel.Get(Protocol_1.Aki.Protocol.Wjg.Proto_Photography)) ? e.Has(o) || (e.Add(o); this.$pt.PlayLevelSequenceByName("Unlock")) : Log_1.Log.CheckError() && Log_1.Log.Error("PhotoCamera", 72, "拍照解锁动画取存储项失败", ["道具id", o]))
    }
    Clear()
    {
        this.$pt?.Clear();
        this.$pt = void 0
    }
}
exports.PhotoUnlockAnimPlayer = PhotoUnlockAnimPlayer;
//# sourceMappingURL=PhotoUnlockAnimPlayer.js.map
