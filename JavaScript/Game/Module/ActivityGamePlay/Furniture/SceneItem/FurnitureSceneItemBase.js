"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.FurnitureSceneItemBase = exports.FurnitureLevelContext = void 0;
const puerts_1 = require("puerts");
UE = require("ue");
CustomPromise_1 = require("../../../../../Core/Common/CustomPromise");
MathUtils_1 = require("../../../../../Core/Utils/MathUtils");
StringUtils_1 = require("../../../../../Core/Utils/StringUtils");
GlobalData_1 = require("../../../../GlobalData");
class FurnitureLevelContext
{

    constructor(t, s)
    {

        this.Transform = t;
        this.PrefabPath = s;
        this.LevelStreamingDynamic = void 0
    }
}
exports.FurnitureLevelContext = FurnitureLevelContext;
class FurnitureSceneItemBase
{

    constructor(t)
    {

        this.FurnitureConfigId = 0;
        this.SceneItemType = 0;
        this.Sjl = void 0;
        this.ac = 0;
        this.RootTransform = void 0;
        this.Wwg = !1;
        this.FurnitureConfigId = t
    }
    async LoadAndShowAsync(t)
    {

        return !!await this.LoadAsync(t) && this.Show()
    }
    async LoadAsync(t)
    {

        return 0 === this.ac && (this.RootTransform = t; this.ac = 1; this.Sjl = new CustomPromise_1.CustomPromise; this.LoadAsyncImplement(t).then(t =>
        {

            this.Sjl?.SetResult(t);
            this.ac = 2
        }), await this.Sjl.Promise)
    }
    Show()
    {

        return (2 === this.ac || 4 === this.ac) && (this.ShowImplement(); this.ac = 3, !0)
    }
    Hide()
    {

        return 3 === this.ac && (this.HideImplement(); this.ac = 4, !0)
    }
    async LoadLevelInstanceAsync(t)
    {

        var s = t.Transform;
        e = t.PrefabPath;
        if (StringUtils_1.StringUtils.IsBlank(e)) return !1;
        var i = (0, puerts_1.$ref)(!1);
        MathUtils_1.MathUtils.CommonTempVector.Reset(), MathUtils_1.MathUtils.CommonTempRotator.Reset();
        const r = UE.LevelStreamingDynamic.LoadLevelInstance(GlobalData_1.GlobalData.World, e; s.GetLocation().ToUeVectorOld(); s.GetRotation().Rotator().ToUeRotator(), i);
        if (!(t.LevelStreamingDynamic = r)) return this.ac = 0, !1;
        if (r.bInitiallyLoaded = !0; r.bInitiallyVisible = !1; r.SetShouldBeLoaded(!0); r.SetShouldBeVisible(!1), !(0, puerts_1.$unref)(i)) return this.ac = 0, !1;
        const n = new CustomPromise_1.CustomPromise;
        h = () =>
        {

            r.OnLevelLoaded.Remove(h);
            n.SetResult()
        };
        return r.OnLevelLoaded.Add(h), await n.Promise, !0
    }
    UnloadLevelInstance(t)
    {

        var s = t.LevelStreamingDynamic;
        s && s.IsValid() && (s.OnLevelLoaded.Clear(); s.SetShouldBeLoaded(!1); s.SetShouldBeVisible(!1); s.SetIsRequestingUnloadAndRemoval(!0); t.LevelStreamingDynamic = void 0)
    }
    ShowLevelInstance(t)
    {

        t.LevelStreamingDynamic?.SetShouldBeVisible(!0)
    }
    HideLevelInstance(t)
    {

        t.LevelStreamingDynamic?.SetShouldBeVisible(!1)
    }
    Unload()
    {

        0 !== this.ac && 5 !== this.ac && (this.UnloadImplement(); 1 === this.ac && this.Sjl?.SetResult(!1); this.ac = 5)
    }
    MarkAsNeedUnload()
    {

        this.Wwg = !0
    }
    IsNeedUnload()
    {

        return this.Wwg
    }
    IsLoaded()
    {

        return 2 === this.ac
    }
    IsUnloaded()
    {

        return 5 === this.ac
    }
    IsLoading()
    {

        return 1 === this.ac
    }
    GetSceneItemType()
    {

        return this.SceneItemType
    }
    IsEntityType()
    {

        return 1 === this.SceneItemType || 2 === this.SceneItemType
    }
}
exports.FurnitureSceneItemBase = FurnitureSceneItemBase;
//# sourceMappingURL=FurnitureSceneItemBase.js.map
