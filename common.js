module.exports = {
  run: [
    {
      method: "shell.run",
      params: {
        message: [
          "git clone https://github.com/KwaiVGI/LivePortrait app",
        ]
      }
    },
    {
      method: "script.start",
      params: {
        uri: "torch.js",
        params: {
          venv: "env",
          path: "app",
          // xformers: true
        }
      }
    },
    {
      method: "shell.run",
      params: {
        venv: "env",
        path: "app",
        message: [
          "uv pip install -r {{platform==='darwin' ? 'requirements_macOS.txt' : 'requirements.txt'}} --index-strategy unsafe-best-match",
          "uv pip install \"pydantic>=2.0,<2.11.0\"",
          "uv pip install huggingface_hub==0.36.2 fastapi==0.122.0"
        ]
      }
    },
    {
      when: "{{gpu === 'nvidia'}}",
      method: "shell.run",
      params: {
        venv: "env",
        path: "app",
        message: "uv pip install onnxruntime==1.19.2"
      }
    },
    {
      when: "{{gpu === 'nvidia'}}",
      method: "shell.run",
      params: {
        message: "python setup.py build install",
        path: "app/src/utils/dependencies/XPose/models/UniPose/ops",
        venv: "{{path.resolve(cwd, 'app/env')}}"
      }
    },
    {
      method: "fs.rm",
      params: {
        path: "app/pretrained_weights" 
      }
    },
    {
      method: "shell.run",
      params: {
        path: "app",
        message: [
          "git lfs install",
          "git clone --depth=1 https://huggingface.co/KwaiVGI/LivePortrait pretrained_weights"
        ]
      }
    },
  ]
}
