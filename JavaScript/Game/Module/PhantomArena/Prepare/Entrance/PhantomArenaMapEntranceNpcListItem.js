"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PhantomArenaMapEntranceNpcListItem = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../../Core/Common/Log"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract"),
    LguiUtil_1 = require("../../../Util/LguiUtil"),
    PhantomArenaDefine_1 = require("../../PhantomArenaDefine");
class PhantomArenaMapEntranceNpcListItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.hyc = 0, this.ksf = void 0, this.SelectCallBack = void 0, this.jbe = t => {
            0 !== t && (this.SelectCallBack?.(this.hyc), this.ScrollViewDelegate?.SelectGridProxy(this
                .GridIndex, this.DisplayIndex, !1))
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIExtendToggle],
            [1, UE.UITexture],
            [2, UE.UIItem],
            [3, UE.UIText],
            [4, UE.UIText],
            [5, UE.UIItem],
            [6, UE.UIText],
            [7, UE.UIItem],
            [8, UE.UIText]
        ], this.BtnBindInfo = [
            [0, this.jbe]
        ]
    }
    OnStart() {
        this.GetExtendToggle(0)
            .CanExecuteChange.Bind(() => this.GridIndex !== this.ScrollViewDelegate?.GetSelectedGridIndex()),
            this.GetExtendToggle(0)
            .SetToggleState(0, !1), this.GetItem(2)
            .SetUIActive(!1), this.GetItem(5)
            .SetUIActive(!1), this.GetItem(7)
            .SetUIActive(!1)
    }
    Refresh(t, e, i) {
        this.hyc = t;
        var s = ModelManager_1.ModelManager.PhantomArenaModel?.GetPermanentChallengeStateById(t),
            r = ConfigManager_1.ConfigManager.PhantomArenaConfig?.GetPhantomBattleChallengeConfig(t);
        if (r) {
            var a = ModelManager_1.ModelManager.PhantomArenaModel?.GetPermanentChallengeData(t)
                ?.lpf ?? !0,
                n = a ? r.NpcName : "PhantomBattle_1164";
            switch (this.ksf?.SetUIActive(!1), this.GetText(4)
                ?.SetText(r.NpcNumber), s) {
                case 0:
                    this.ksf = this.GetItem(7), LguiUtil_1.LguiUtil.TrySetLocalTextNew(this.GetText(8), n);
                    break;
                case 1:
                    this.ksf = this.GetItem(2), LguiUtil_1.LguiUtil.TrySetLocalTextNew(this.GetText(3), n);
                    break;
                case 2:
                    this.ksf = this.GetItem(5), LguiUtil_1.LguiUtil.TrySetLocalTextNew(this.GetText(6), n)
            }
            this.ksf?.SetUIActive(!0), a ? this.TrySetTextureByPath(r.NpcMapHead, this.GetTexture(1)) : (s =
                ConfigManager_1.ConfigManager.UiResourceConfig?.GetResourcePath(PhantomArenaDefine_1
                    .MYSTERY_NPC_HEAD), this.TrySetTextureByPath(s, this.GetTexture(1)))
        } else Log_1.Log.CheckError() && Log_1.Log.Error("PhantomArena", 87,
            "PhantomArenaMapEntranceNpcListItem获取挑战配置失败", ["ChallengeId", t])
    }
    OnSelected(t) {
        this.GetExtendToggle(0)
            ?.SetToggleState(1, t)
    }
    OnDeselected(t) {
        this.GetExtendToggle(0)
            ?.SetToggleState(0, t)
    }
    GetKey(t, e) {
        return t
    }
}
exports.PhantomArenaMapEntranceNpcListItem = PhantomArenaMapEntranceNpcListItem;
//# sourceMappingURL=PhantomArenaMapEntranceNpcListItem.js.map
