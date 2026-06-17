"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PinballRoleSpineItem = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../../../Core/Common/Log"),
    ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    UiAsyncTask_1 = require("../../../../../Ui/Base/UiAsyncTask"),
    UiPanelBase_1 = require("../../../../../Ui/Base/UiPanelBase"),
    LoadAsyncPromise_1 = require("../../../../UiComponent/LoadAsyncPromise");
class PinballRoleSpineItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.RoleId = 0, this.RoleSpineAnim = "Attack", this.v$e = !1, this.U4C = void 0,
            this.D4C = void 0
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.SpineSkeletonAnimationComponent],
            [1, UE.SpineSkeletonAnimationComponent]
        ]
    }
    RefreshRole(i, e = "Idle_Fight", s = !0) {
        var t = new UiAsyncTask_1.UiAsyncTask("PinballRoleSpineItem", async () => {
            await this.RefreshRoleAsync(i, e, s)
        });
        this.RunAsyncTask(t)
    }
    async RefreshRoleAsync(i, e = "Idle_Fight", s = !0) {
        i <= 0 ? Log_1.Log.CheckError() && Log_1.Log.Error("Pinball", 43, "[PinballRoleSpineItem]  角色id无效") :
            this.v$e ? Log_1.Log.CheckError() && Log_1.Log.Error("Pinball", 43,
                "[PinballRoleSpineItem]  正在加载角色资源，无法刷新") : (this.v$e = !0, this.RoleId = i, this.RoleSpineAnim =
                e, await this.LoadRoleSpineAsync(i)
                .finally(() => {
                    this.v$e = !1
                }) && this.SetSpineAnim(this.RoleSpineAnim, s))
    }
    async LoadRoleSpineAsync(i) {
        i = ConfigManager_1.ConfigManager.PinballConfig.GetPinballRoleConfigById(i);
        if (!i) return !1;
        this.CancelLoadRoleSpine(), this.U4C = new LoadAsyncPromise_1.LoadAsyncPromise(i.SpineAtlasPath, UE
            .SpineAtlasAsset), this.D4C = new LoadAsyncPromise_1.LoadAsyncPromise(i.SpineSkeletonDataPath,
            UE.SpineSkeletonDataAsset);
        var e, s, [i, t] = await Promise.all([this.U4C.Promise, this.D4C.Promise]);
        return !(!i || !t || (e = this.GetSpine(0), s = this.GetSpine(1), !(e && s && e.IsValid() && s
        .IsValid())) || (e.Atlas = i, e.SkeletonData = t, s.Atlas = i, s.SkeletonData = t, this.U4C =
            void 0, this.D4C = void 0))
    }
    CancelLoadRoleSpine() {
        this.U4C && (this.U4C.CancelAsyncLoad(), this.U4C = void 0), this.D4C && (this.D4C.CancelAsyncLoad(),
            this.D4C = void 0)
    }
    SetSpineAnim(i, e = !0) {
        this.v$e || (this.GetSpine(0)
            .SetAnimation(0, i, e), this.GetSpine(1)
            .SetAnimation(0, i, e))
    }
}
exports.PinballRoleSpineItem = PinballRoleSpineItem;
//# sourceMappingURL=PinballRoleSpineItem.js.map
