"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FightPhotoEventTipView = void 0;
const UE = require("ue"),
    CustomPromise_1 = require("../../../../../../Core/Common/CustomPromise"),
    ResourceSystem_1 = require("../../../../../../Core/Resource/ResourceSystem"),
    EventDefine_1 = require("../../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../../Common/Event/EventSystem"),
    TimeUtil_1 = require("../../../../../Common/TimeUtil"),
    ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    UiTickViewBase_1 = require("../../../../../Ui/Base/UiTickViewBase"),
    LguiUtil_1 = require("../../../../Util/LguiUtil"),
    FightPhotoController_1 = require("../FightPhotoController"),
    patternTextureList = [
        "/Game/Aki/UI/UIResources/Common/Image/Com/Photo/T_BattlePhotoPatternNum01.T_BattlePhotoPatternNum01",
        "/Game/Aki/UI/UIResources/Common/Image/Com/Photo/T_BattlePhotoPatternNum02.T_BattlePhotoPatternNum02",
        "/Game/Aki/UI/UIResources/Common/Image/Com/Photo/T_BattlePhotoPatternNum03.T_BattlePhotoPatternNum03"
    ],
    numberTextureList = ["/Game/Aki/UI/UIResources/Common/Image/Com/Photo/T_BattlePhotoNum01.T_BattlePhotoNum01",
        "/Game/Aki/UI/UIResources/Common/Image/Com/Photo/T_BattlePhotoNum02.T_BattlePhotoNum02",
        "/Game/Aki/UI/UIResources/Common/Image/Com/Photo/T_BattlePhotoNum03.T_BattlePhotoNum03"
    ],
    DEFAULT_TIP_DURATION = 3;
class FightPhotoEventTipView extends UiTickViewBase_1.UiTickViewBase {
    constructor() {
        super(...arguments), this.pkd = new Map, this.vkd = new Map, this.r1t = 0, this.e8 = 0, this.ykd = !1,
            this.OnPreparePhotoScreenShot = t => {
                this.IsShowOrShowing && this.GetRootItem()
                    ?.SetUIActive(t)
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UITexture],
            [1, UE.UITexture],
            [2, UE.UIText]
        ]
    }
    async OnBeforeStartAsync() {
        var e = [];
        for (let t = 0; t < patternTextureList.length; t++) e.push(this.$In(patternTextureList[t], this.pkd,
        t));
        for (let t = 0; t < patternTextureList.length; t++) e.push(this.$In(numberTextureList[t], this.vkd, t));
        await Promise.all(e)
    }
    OnStart() {
        var t = this.OpenParam,
            e = t.MainTextObj?.TextKey ?? "",
            e = (e && LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(2), e), FightPhotoController_1
                .stepTextIdList.indexOf(e));
        this.hVu(e);
        let o = DEFAULT_TIP_DURATION;
        t.Duration ? o = t.Duration : t.TypeId && (e = ConfigManager_1.ConfigManager.GenericPromptConfig
                .GetPromptTypeInfo(t.TypeId)) && (o = e.Duration), this.r1t = o * TimeUtil_1.TimeUtil
            .InverseMillisecond
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnPreparePhotoScreenShot, this
            .OnPreparePhotoScreenShot)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnPreparePhotoScreenShot, this
            .OnPreparePhotoScreenShot)
    }
    OnBeforeDestroy() {
        this.pkd.clear(), this.vkd.clear()
    }
    OnTick(t) {
        this.ykd || (this.e8 += t, this.e8 > this.r1t && (this.ykd = !0, this.CloseMe()))
    }
    hVu(t) {
        var e = this.pkd.get(t),
            e = (e ? (this.GetTexture(0)
                    ?.SetTexture(e), this.GetTexture(0)
                    ?.SetUIActive(!0)) : this.GetTexture(0)
                ?.SetUIActive(!1), this.vkd.get(t));
        e ? (this.GetTexture(1)
                ?.SetTexture(e), this.GetTexture(1)
                ?.SetUIActive(!0)) : this.GetTexture(1)
            ?.SetUIActive(!1)
    }
    async $In(t, e, o) {
        const i = new CustomPromise_1.CustomPromise;
        return ResourceSystem_1.ResourceSystem.LoadAsync(t, UE.Texture, t => {
            t && e.set(o, t), i.SetResult()
        }, 100, this.MemoryTag), i.Promise
    }
}
exports.FightPhotoEventTipView = FightPhotoEventTipView;
//# sourceMappingURL=FightPhotoEventTipView.js.map
